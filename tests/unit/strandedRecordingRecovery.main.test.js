// @vitest-environment node
// ELECTRON-7R end to end in the main process: a recording whose saving failed
// (resampler failure, history 'failed' without a file, originals retained) is
// finalized by startup recovery or by History "Restore and upload" and queued
// for upload into its OWNER's account only. The real recovery, adoption,
// restore, finalization, queue and owner-gate functions of electron-main.js run
// with narrow stand-ins; uploadWithRetry (the network) is a spy.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ffmpeg = require('fluent-ffmpeg');
const FFMPEG = require('@ffmpeg-installer/ffmpeg').path;
const FFPROBE = require('@ffprobe-installer/ffprobe').path;
ffmpeg.setFfmpegPath(FFMPEG);
ffmpeg.setFfprobePath(FFPROBE);
const native = require('../../src-electron/native-source-persistence');
const session = require('../../src-electron/native-recording-session');
const { createRecordingPersistence, readFinalizedRecording, listSessions } = require('../../src-electron/recording-persistence');
const { createNativeSourceFinalization } = require('../../src-electron/native-source-finalization');
const { validateNativeMedia } = require('../../src-electron/native-media-validation');
const { assessRecordingUpload, FINALIZATION_PENDING_MARKER } = require('../../src-electron/recording-upload-eligibility');
const { findFileManagerMetadata } = require('../../src-electron/file-manager-metadata');
const { writeFileAtomic, syncDirectorySync, listChunkBatches } = require('../../src-electron/durable-files');
const { withCaptureWarnings } = require('../../src-electron/recording-history-warnings');
const { repairRecoveredHistoryRecord } = require('../../src-electron/recording-export');
const { tokenUserId, canUploadForUser } = require('../../src-electron/upload-safety');

const OWNER = 'owner-account-1';
const OTHER = 'other-account-2';
const LONG_GAP_SECONDS = 300;
const MAIN = fs.readFileSync(path.resolve('src-electron/electron-main.js'), 'utf8').replace(/\r\n/g, '\n');

// Source of one top-level function, from its signature to its closing brace.
function extract(signature) {
  const start = MAIN.indexOf(`\n${signature}`);
  if (start < 0) throw new Error(`Missing ${signature}`);
  let index = MAIN.indexOf(') {\n', start) + 2, depth = 0;
  for (; index < MAIN.length; index++) {
    if (MAIN[index] === '{') depth++;
    else if (MAIN[index] === '}' && --depth === 0) return MAIN.slice(start + 1, index + 1);
  }
  throw new Error(`Unbalanced ${signature}`);
}
function line(prefix) {
  const start = MAIN.indexOf(`\n${prefix}`);
  if (start < 0) throw new Error(`Missing ${prefix}`);
  return MAIN.slice(start + 1, MAIN.indexOf(';\n', start) + 1);
}
function memoryStore(initial = {}) {
  const data = JSON.parse(JSON.stringify(initial));
  return { get: (key, fallback) => (key in data ? JSON.parse(JSON.stringify(data[key])) : fallback), set: (key, value) => { data[key] = JSON.parse(JSON.stringify(value)); } };
}
const token = userId => `h.${Buffer.from(JSON.stringify({ userId })).toString('base64url')}.s`;
function runCommand(command, timeout = 120000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { command.kill('SIGKILL'); reject(new Error('Media timeout')); }, Math.min(timeout, 120000));
    command.on('error', error => { clearTimeout(timer); reject(error); }).on('end', () => { clearTimeout(timer); resolve(); }).run();
  });
}
const probe = file => new Promise((resolve, reject) => ffmpeg.ffprobe(file, (error, data) => error ? reject(error) : resolve(data)));

let root;
beforeEach(async () => { root = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'suisse-stranded-main-')); });
afterEach(async () => {
  vi.restoreAllMocks();
  const resolved = path.resolve(root);
  if (path.dirname(resolved) !== path.resolve(os.tmpdir()) || !path.basename(resolved).startsWith('suisse-stranded-main-')) throw new Error('Unsafe fixture cleanup');
  await fs.promises.rm(resolved, { recursive: true, force: true });
});

function mainProcess(history = [], { signedIn = OWNER } = {}) {
  const context = {
    fs, path, JSON, Date, Promise, Number, String, Object, Array, Math, Set, Map, Buffer, parseFloat, clearTimeout, console,
    setTimeout: (fn, ms) => setTimeout(fn, Math.min(ms, 5)),
    log: { info: () => {}, warn: () => {}, error: () => {} },
    Sentry: { captureMessage: vi.fn(), captureException: vi.fn() },
    // The recovery lines hand their failed attempt to reporting as an Error.
    sentryReporting: { failedAttemptError: require('../../src-electron/sentry-reporting').failedAttemptError },
    historyStore: memoryStore({ recordings: history }), uploadQueueStore: memoryStore(), activeRecordingStore: memoryStore(),
    getRecordingsPath: () => root, getRecordingPath: id => path.join(root, id),
    getActiveRecording: () => null, clearActiveRecording: () => {},
    inFlightUploads: new Set(), recordingLocks: new Map(), withRecordingLock: (id, fn) => fn(),
    isRecoveryRunning: false, isProcessingUploads: false, unsavedRecordingId: null, isRecordingInProgress: false,
    mainWindow: { isDestroyed: () => false, webContents: { send: vi.fn() } },
    // Identity: only the main-side token says who is signed in.
    getAuthToken: vi.fn(async () => (signedIn ? token(signedIn) : null)), tokenUserId, canUploadForUser,
    uploadWithRetry: vi.fn(async () => ({ success: true, audioFileId: 'remote-1', transcriptionId: 't-1' })),
    readUploadReceipt: () => null, updateRecordingPowerBlocker: () => {}, saveUploadOutcome: vi.fn(),
    FINALIZATION_PENDING_MARKER, readFinalizedRecording, listSessions, listChunkBatches, usesNativeSources: session.usesNativeSources,
    assessRecordingUpload, withCaptureWarnings, repairRecoveredHistoryRecord, writeFileAtomic, syncDirectorySync,
    findFileManagerMetadata, nativeSourcePersistence: native,
    validateAudioOutput: file => { const size = fs.statSync(file).size; return { valid: size > 0, size }; },
    getAudioMetadata: probe, safeParseDuration: metadata => Number(metadata?.format?.duration) || 0,
    // finalizeRecording's production dependencies, with the real native builder.
    canFinalizeRecording: async () => ({ canFinalize: true }), activeAudioTee: null,
    createRecordingPersistence, createNativeSourceFinalization, validateNativeMedia, ffmpeg,
    ffmpegWithTimeout: (command, timeout) => runCommand(command, timeout), FFMPEG_TIMEOUT_MS: 120000,
    resolveBundledBinaryPaths: () => ({ ffmpeg: FFMPEG, ffprobe: FFPROBE }), getAvailableSpaceDetailed: async () => ({ fallback: true }),
    recordCaptureWarning: vi.fn(), updateRecordingMetadataOnCompletion: vi.fn(), checkForTruncation: vi.fn(),
    ipcMain: { handle: () => {} }, validateRecordId: id => id,
  };
  const code = [line('const RECOVERY_TERMINAL_STATUSES'), ...['function recordingOwner(', 'function addToUploadQueue(',
    'function removeFromUploadQueue(', 'function updateUploadQueueRetry(', 'async function processPendingUploads(',
    'function adoptRecoveredRecording(', 'function logForeignRecordingEntries(', 'function markRecoveryFailed(', 'function hasRetainedSourceAudio(',
    'function heldUploadReason(', 'async function queueOwnerForUpload(', 'function requeueRecoveredUpload(',
    'async function restoreRetainedRecording(', 'async function recoverOrphanedRecordings(',
    'async function combineChunksForRecovery(', 'async function finalizeRecording('].map(extract)].join('\n\n');
  const api = vm.runInNewContext(`${code}\n({ recoverOrphanedRecordings, restoreRetainedRecording, processPendingUploads, queueOwnerForUpload });`, context);
  const sent = kind => context.mainWindow.webContents.send.mock.calls.filter(([channel, data]) => channel === 'system:capture-warning' && data.kind === kind).map(([, data]) => data);
  // Startup recovery starts the queue without awaiting it; wait until it is idle.
  const settle = () => vi.waitFor(() => { if (context.isProcessingUploads) throw new Error('queue busy'); }, { timeout: 10000 });
  return { ...api, context, sent, settle, history: () => context.historyStore.get('recordings', []), queue: () => context.uploadQueueStore.get('pendingUploads', []) };
}

// The folder an affected customer has: native capture, metadata with the
// owner, a microphone source with a clock gap (five minutes reproduces the
// resampler failure), the pending marker of the failed attempt.
async function strandedRecording({ bytes, gapSeconds = LONG_GAP_SECONDS, owner = OWNER } = {}) {
  const recordId = randomUUID(), recordPath = path.join(root, recordId);
  await fs.promises.mkdir(recordPath);
  await session.markNativeCaptureSession(recordPath);
  await fs.promises.writeFile(path.join(recordPath, 'metadata.json'), JSON.stringify({ recordId, ...(owner ? { userId: owner } : {}), startedAt: '2026-11-11T11:25:00.000Z', version: 1 }));
  if (!bytes) {
    const webm = path.join(root, `${recordId}.webm`);
    await runCommand(ffmpeg().input('sine=f=440:d=1:r=48000').inputFormat('lavfi').input('sine=f=880:d=1:r=48000').inputFormat('lavfi')
      .complexFilter(`[0][1]concat=n=2:v=0:a=1,asetpts='if(gte(T,1),PTS+${gapSeconds}/TB,PTS)'`).audioCodec('libopus').output(webm));
    bytes = fs.readFileSync(webm);
  }
  const sourceId = randomUUID(), cut = Math.floor(bytes.length / 2);
  await native.beginSource(recordPath, { sourceId, kind: 'microphone', startOffsetMs: 0, mimeType: 'audio/webm;codecs=opus', settings: { channelCount: 1 } });
  await native.markSourceStarted(recordPath, sourceId, { startOffsetMs: 0 });
  await native.saveSourceChunk(recordPath, sourceId, bytes.subarray(0, cut), 0);
  await native.saveSourceChunk(recordPath, sourceId, bytes.subarray(cut), 1);
  await native.endSource(recordPath, sourceId, { endOffsetMs: (gapSeconds + 2) * 1000, chunkCount: 2, reason: 'stopped' });
  await fs.promises.writeFile(path.join(recordPath, FINALIZATION_PENDING_MARKER), JSON.stringify({ version: 1, startedAt: '2026-11-11T12:31:00.000Z' }));
  const entry = { id: recordId, userId: owner || 'unknown', createdAt: '2026-11-11T11:25:00.000Z', duration: 3960, fileSize: 0, filePath: '',
    uploadStatus: 'failed', storagePreference: 'keep',
    uploadError: `Native source ${sourceId} timestamp compensation failed; original native audio is retained` };
  return { recordId, recordPath, sourceId, bytes, entry };
}
const originals = recordPath => native.inspectNativeSources(recordPath).map(source => Buffer.concat(source.chunkPaths.map(file => fs.readFileSync(file))));

describe('stranded recording recovery in the main process (ELECTRON-7R)', () => {
  it('startup recovery finalizes it with the fixed code and uploads it into the owner\'s account', async () => {
    const stranded = await strandedRecording();
    const main = mainProcess([stranded.entry]);
    await main.recoverOrphanedRecordings();
    await main.settle();
    const filePath = path.join(stranded.recordPath, 'audio.webm');
    expect(main.context.uploadWithRetry).toHaveBeenCalledTimes(1);
    expect(main.context.uploadWithRetry).toHaveBeenCalledWith(stranded.recordId, filePath, expect.anything(), 2);
    expect(main.history()[0]).toMatchObject({ id: stranded.recordId, userId: OWNER, uploadStatus: 'uploaded', audioFileId: 'remote-1', filePath, recovered: true });
    expect(main.queue()).toEqual([]);
    expect(main.context.mainWindow.webContents.send).toHaveBeenCalledWith('recording:recovered', expect.objectContaining({ count: 1 }));
    expect(main.sent('recovered-upload-held')).toEqual([]);
    expect(fs.existsSync(path.join(stranded.recordPath, FINALIZATION_PENDING_MARKER))).toBe(false);
    const receipt = JSON.parse(fs.readFileSync(path.join(stranded.recordPath, 'finalized.json'), 'utf8'));
    expect(receipt.warnings).toContainEqual(expect.objectContaining({ kind: 'native-source-timestamp-resample-fallback', timeline: 'sample-order-restored-gaps' }));
    expect(Math.abs(Number((await probe(filePath)).format.duration) - (LONG_GAP_SECONDS + 2))).toBeLessThan(0.1);
    expect(originals(stranded.recordPath)[0].equals(stranded.bytes)).toBe(true);
  }, 180000);

  // ELECTRON-9E, the same lock at the end of saving: a scanner holds
  // active-recording.json while the finished recording is taken out of it.
  const clearWith = code => vm.runInNewContext(`${extract('function clearActiveRecording(')}\nclearActiveRecording`, {
    activeRecordingStore: { set: () => { throw Object.assign(new Error(`${code}: rename active-recording.json`), { code }); } }, log: { warn: () => {} },
  });
  it.each([
    ['the recording it names is saved', true, 'EPERM'],
    ['the recording it names is saved', true, 'EBUSY'],
    ['start-up recovery is done', false, 'EACCES'],
  ])('a locked state file when %s (named: %s, %s) hides no saved recording and holds back no upload', async (_when, named, code) => {
    const stranded = await strandedRecording({ gapSeconds: 2 });
    const main = mainProcess([stranded.entry]);
    main.context.getActiveRecording = () => (named ? { recordId: stranded.recordId } : null);
    main.context.clearActiveRecording = clearWith(code);
    await main.recoverOrphanedRecordings();
    await main.settle();
    expect(main.sent('recovery-failed')).toEqual([]);
    expect(main.context.uploadWithRetry).toHaveBeenCalledTimes(1);
    expect(main.history()[0]).toMatchObject({ id: stranded.recordId, uploadStatus: 'uploaded', recovered: true });
    expect(main.context.mainWindow.webContents.send).toHaveBeenCalledWith('recording:recovered', expect.objectContaining({ count: 1 }));
  }, 180000);
  it('any other failure of the state file is still thrown', () => {
    expect(clearWith('ENOSPC')).toThrow('ENOSPC');
  });

  // ELECTRON-8R: the customer had looked for his audio in Finder after a failed
  // save; Finder left its .DS_Store in the folders he opened, and from then on
  // every startup refused the recording ("invalid source ID").
  it('startup recovery recovers and uploads a recording whose folders hold Finder\'s files, and its log says where they were', async () => {
    const stranded = await strandedRecording();
    const sources = path.join(stranded.recordPath, 'native-sources'), source = path.join(sources, stranded.sourceId);
    const finder = Buffer.from('0000000142756431', 'hex');
    const strays = [stranded.recordPath, sources, source, path.join(source, 'chunks')].map(directory => path.join(directory, '.DS_Store'));
    for (const file of strays) await fs.promises.writeFile(file, finder);
    const main = mainProcess([stranded.entry]);
    main.context.log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
    await main.recoverOrphanedRecordings();
    await main.settle();
    const filePath = path.join(stranded.recordPath, 'audio.webm');
    expect(main.context.log.error).not.toHaveBeenCalled();
    expect(main.context.uploadWithRetry).toHaveBeenCalledTimes(1);
    expect(main.context.uploadWithRetry).toHaveBeenCalledWith(stranded.recordId, filePath, expect.anything(), 2);
    expect(main.history()[0]).toMatchObject({ id: stranded.recordId, userId: OWNER, uploadStatus: 'uploaded', audioFileId: 'remote-1', filePath, recovered: true });
    expect(main.sent('recovery-failed')).toEqual([]);
    const said = main.context.log.info.mock.calls.map(call => String(call[0])).find(text => text.includes('file-manager file'));
    expect(said).toContain(`Recovery: ${stranded.recordId} holds 4 file-manager file(s)`);
    expect(said).toContain('native-sources/.DS_Store');
    expect(originals(stranded.recordPath)[0].equals(stranded.bytes)).toBe(true);
    for (const file of strays) expect(fs.readFileSync(file)).toEqual(finder);
  }, 180000);

  it('startup recovery still refuses a recording with an unknown folder in its source list, keeps everything and logs what kind of entry it is', async () => {
    const stranded = await strandedRecording();
    const unknown = path.join(stranded.recordPath, 'native-sources', 'Interview Hans Muster');
    await fs.promises.mkdir(unknown);
    await fs.promises.writeFile(path.join(unknown, 'chunk_0.webm'), 'audio of unknown origin');
    const main = mainProcess([{ ...stranded.entry, uploadStatus: 'recording', uploadError: undefined }]);
    main.context.log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
    await main.recoverOrphanedRecordings();
    expect(main.context.uploadWithRetry).not.toHaveBeenCalled();
    expect(main.history()[0]).toMatchObject({ uploadStatus: 'failed', filePath: null });
    expect(main.history()[0].uploadError).toMatch(/unexpected directory \(name: 21 characters, mark [0-9a-f]{8}\) in source list/);
    expect(main.sent('recovery-failed')).toEqual([{ kind: 'recovery-failed', recordId: stranded.recordId }]);
    const logged = [...main.context.log.info.mock.calls, ...main.context.log.error.mock.calls].map(call => call.map(String).join(' ')).join('\n');
    expect(logged).toMatch(new RegExp(`Recovery: ${stranded.recordId} has 1 other entry in its source list: directory \\(name: 21 characters, mark [0-9a-f]{8}\\)`));
    expect(logged).not.toContain('Hans');
    const chunks = path.join(stranded.recordPath, 'native-sources', stranded.sourceId, 'chunks');
    expect(Buffer.concat([0, 1].map(index => fs.readFileSync(path.join(chunks, `chunk_${index}.webm`)))).equals(stranded.bytes)).toBe(true);
    expect(fs.readFileSync(path.join(unknown, 'chunk_0.webm'), 'utf8')).toBe('audio of unknown origin');
    expect(fs.existsSync(path.join(stranded.recordPath, 'audio.webm'))).toBe(false);
  }, 180000);

  it('"Restore and upload" rebuilds it from the retained originals and uploads it into the owner\'s account', async () => {
    const stranded = await strandedRecording();
    const main = mainProcess([stranded.entry]);
    main.context.isRecoveryRunning = true;
    expect(await main.restoreRetainedRecording(stranded.recordId)).toMatchObject({ success: false, code: 'BUSY' });
    main.context.isRecoveryRunning = false;
    const result = await main.restoreRetainedRecording(stranded.recordId);
    expect(result).toMatchObject({ success: true, queued: true, filePath: path.join(stranded.recordPath, 'audio.webm') });
    await main.settle();
    expect(main.context.uploadWithRetry).toHaveBeenCalledTimes(1);
    expect(main.context.uploadWithRetry).toHaveBeenCalledWith(stranded.recordId, result.filePath, expect.anything(), 2);
    expect(main.history()[0]).toMatchObject({ uploadStatus: 'uploaded', filePath: result.filePath, uploadError: null });
    expect(originals(stranded.recordPath)[0].equals(stranded.bytes)).toBe(true);
  }, 180000);

  it('keeps the originals, the failed status and the reason when restoring fails, and marks a failed startup', async () => {
    const stranded = await strandedRecording({ bytes: Buffer.from('not-a-recording-but-preserved-source-bytes') });
    const main = mainProcess([{ ...stranded.entry, uploadStatus: 'recording', uploadError: undefined }]);
    await main.recoverOrphanedRecordings();
    expect(main.history()[0]).toMatchObject({ uploadStatus: 'failed', filePath: null });
    expect(main.history()[0].uploadError).toBeTruthy();
    expect(main.sent('recovery-failed')).toEqual([{ kind: 'recovery-failed', recordId: stranded.recordId }]);
    const result = await main.restoreRetainedRecording(stranded.recordId);
    expect(result.success).toBe(false);
    expect(result.error).toBeTruthy();
    expect(main.history()[0]).toMatchObject({ uploadStatus: 'failed', filePath: null, uploadError: result.error.slice(0, 500) });
    expect(main.queue()).toEqual([]);
    expect(main.context.uploadWithRetry).not.toHaveBeenCalled();
    expect(originals(stranded.recordPath)[0].equals(stranded.bytes)).toBe(true);
    expect(fs.existsSync(path.join(stranded.recordPath, FINALIZATION_PENDING_MARKER))).toBe(true);
  }, 120000);

  it('offers nothing to restore without retained originals and never touches a finished recording', async () => {
    const recordId = randomUUID();
    await fs.promises.mkdir(path.join(root, recordId));
    const main = mainProcess([{ id: recordId, userId: OWNER, uploadStatus: 'failed', filePath: '' }]);
    expect(await main.restoreRetainedRecording(recordId)).toMatchObject({ success: false, code: 'NO_RETAINED_AUDIO' });
    const stranded = await strandedRecording({ bytes: Buffer.from('preserved') });
    const done = mainProcess([{ ...stranded.entry, uploadStatus: 'uploaded', audioFileId: 'remote' }]);
    await done.recoverOrphanedRecordings();
    expect(done.history()[0]).toMatchObject({ uploadStatus: 'uploaded', audioFileId: 'remote' });
  }, 60000);
});

// Areg, 12.11.2026: a restored recording can never land in another account.
// The owner comes from history / metadata.json, never from who is signed in.
describe('a recovered recording uploads only into its owner\'s account', () => {
  const cases = [
    { name: 'the owner is signed in', signedIn: OWNER, owner: OWNER, uploads: true, code: null, held: null },
    { name: 'another account is signed in', signedIn: OTHER, owner: OWNER, uploads: false, code: 'NOT_OWNER', held: 'other-account' },
    { name: 'nobody is signed in', signedIn: null, owner: OWNER, uploads: false, code: 'SIGNED_OUT', held: null },
    { name: 'the owner is unknown', signedIn: OWNER, owner: null, uploads: false, code: 'OWNER_UNKNOWN', held: 'owner-unknown' },
  ];

  it.each(cases)('startup recovery when $name', async ({ signedIn, owner, uploads, held }) => {
    const stranded = await strandedRecording({ gapSeconds: 1, owner });
    // An unknown owner has no metadata userId and no history entry to name one.
    const main = mainProcess(owner ? [stranded.entry] : [], { signedIn });
    await main.recoverOrphanedRecordings();
    await main.settle();
    await main.processPendingUploads(); // a later run of the queue changes nothing
    const filePath = path.join(stranded.recordPath, 'audio.webm');
    expect(fs.existsSync(filePath)).toBe(true); // rebuilt locally in every case
    expect(main.history()[0]).toMatchObject({ id: stranded.recordId, userId: owner || 'unknown', filePath });
    if (uploads) {
      expect(main.context.uploadWithRetry.mock.calls.map(call => call[0])).toEqual([stranded.recordId]);
      expect(main.history()[0].uploadStatus).toBe('uploaded');
    } else {
      expect(main.context.uploadWithRetry).not.toHaveBeenCalled();
      expect(main.history()[0].uploadStatus).toBe('pending');
      // Held in the queue under the owner from metadata, never the signed-in account.
      expect(main.queue()).toEqual([expect.objectContaining({ recordId: stranded.recordId, userId: owner || 'unknown' })]);
    }
    expect(main.sent('recovered-upload-held')).toEqual(held ? [{ kind: 'recovered-upload-held', reason: held }] : []);
  }, 120000);

  it('gives the restored file a fresh retry budget instead of dropping it for an exhausted old entry', async () => {
    const stranded = await strandedRecording({ gapSeconds: 1 });
    const main = mainProcess([stranded.entry]);
    main.context.uploadQueueStore.set('pendingUploads', [{ recordId: stranded.recordId, filePath: '/old/audio.webm', metadata: {}, userId: OWNER, retryCount: 10 }]);
    await main.recoverOrphanedRecordings();
    await main.settle();
    expect(main.context.uploadWithRetry.mock.calls.map(call => call[0])).toEqual([stranded.recordId]);
    expect(main.history()[0].uploadStatus).toBe('uploaded');
  }, 120000);

  it('never takes the signed-in account as owner of a recording made on this computer', async () => {
    const main = mainProcess([], { signedIn: OTHER });
    // Made here, owner in metadata.json: that owner.
    const owned = await strandedRecording({ gapSeconds: 1, bytes: Buffer.from('preserved-bytes') });
    expect(await main.queueOwnerForUpload(owned.recordId)).toBe(OWNER);
    // Made here, owner missing: nobody, so every upload gate refuses it.
    const orphan = await strandedRecording({ gapSeconds: 1, bytes: Buffer.from('preserved-bytes'), owner: null });
    expect(await main.queueOwnerForUpload(orphan.recordId)).toBeNull();
    expect(canUploadForUser(null, OTHER)).toBe(false);
    // A file picked for upload (no recording folder, or only an upload receipt): the uploader.
    expect(await main.queueOwnerForUpload(randomUUID())).toBe(OTHER);
    const picked = randomUUID();
    await fs.promises.mkdir(path.join(root, picked));
    await fs.promises.writeFile(path.join(root, picked, 'upload-receipt.json'), '{}');
    expect(await main.queueOwnerForUpload(picked)).toBe(OTHER);
    // The real upload:start path uses this owner.
    expect(MAIN).toContain('addToUploadQueue(recordId, filePath, metadata, await queueOwnerForUpload(recordId));');
    expect(MAIN).not.toContain('recordingOwner(recordId) || tokenUserId(await getAuthToken())');
  }, 60000);

  it.each(cases)('"Restore and upload" when $name', async ({ signedIn, owner, uploads, code }) => {
    const stranded = await strandedRecording({ gapSeconds: 1, owner });
    const main = mainProcess([stranded.entry], { signedIn });
    const result = await main.restoreRetainedRecording(stranded.recordId);
    await main.settle();
    const filePath = path.join(stranded.recordPath, 'audio.webm');
    if (uploads) {
      expect(result).toMatchObject({ success: true, queued: true, filePath });
      expect(main.context.uploadWithRetry.mock.calls.map(call => call[0])).toEqual([stranded.recordId]);
    } else {
      // Refused before anything is built, queued or sent.
      expect(result).toMatchObject({ success: false, code });
      expect(fs.existsSync(filePath)).toBe(false);
      expect(main.queue()).toEqual([]);
      expect(main.context.uploadWithRetry).not.toHaveBeenCalled();
      expect(main.history()[0]).toMatchObject({ uploadStatus: 'failed', userId: owner || 'unknown' });
    }
    expect(originals(stranded.recordPath)[0].equals(stranded.bytes)).toBe(true);
  }, 120000);
});
