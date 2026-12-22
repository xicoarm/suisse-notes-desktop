// @vitest-environment node
// ELECTRON-9B: a laptop without a network asked for the state of an uploaded
// recording, no request left the computer, and it was reported as a server
// timeout. The same offline passes used up the ten attempts of a recording that
// had not been uploaded yet. The real queue, verification and direct-upload
// functions of electron-main.js run here; requests, stores and clocks are fakes.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const uploadSafety = require('../../src-electron/upload-safety');
const { writeFileAtomic } = require('../../src-electron/durable-files');
const MAIN = fs.readFileSync(path.resolve('src-electron/electron-main.js'), 'utf8').replace(/\r\n/g, '\n');
const OWNER = 'owner-1';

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
const copy = value => JSON.parse(JSON.stringify(value));
const memoryStore = data => ({ get: (key, fallback) => (key in data ? copy(data[key]) : fallback), set: (key, value) => { data[key] = copy(value); } });
const token = `h.${Buffer.from(JSON.stringify({ userId: OWNER })).toString('base64url')}.s`;
const offline = (code = 'ENOTFOUND') => Object.assign(new Error(`getaddrinfo ${code} app.example`), { code });
const timeout = () => Object.assign(new Error('timeout of 10000ms exceeded'), { code: 'ECONNABORTED' });

let root, filePath;
beforeEach(async () => {
  root = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'suisse-offline-'));
  await fs.promises.mkdir(path.join(root, 'rec'));
  filePath = path.join(root, 'rec', 'audio.webm');
  await fs.promises.writeFile(filePath, Buffer.alloc(64, 7));
});
afterEach(async () => { await fs.promises.rm(root, { recursive: true, force: true }); });

function mainProcess({ retryCount = 0, receipt = false } = {}) {
  const stats = fs.statSync(filePath);
  if (receipt) fs.writeFileSync(path.join(root, 'rec', 'upload-receipt.json'), JSON.stringify({ success: true, audioFileId: 'remote-1', ownerId: OWNER, filePath, fileSize: stats.size, fileMtimeMs: stats.mtimeMs }));
  const context = {
    fs, path, JSON, Date, Promise, Math, Object, Set, Map, Buffer, AbortController, setTimeout: fn => setTimeout(fn, 0),
    log: { info: vi.fn(), warn: vi.fn(), error: vi.fn() }, Sentry: { captureMessage: vi.fn(), captureException: vi.fn() },
    historyStore: memoryStore({ recordings: [{ id: 'rec', userId: OWNER, uploadStatus: 'pending', filePath }] }),
    uploadQueueStore: memoryStore({ pendingUploads: [{ recordId: 'rec', filePath, metadata: {}, userId: OWNER, retryCount }] }),
    getRecordingsPath: () => root, getRecordingPath: id => path.join(root, id), getActiveRecording: () => null,
    inFlightUploads: new Set(), recordingLocks: new Map(), activeAbortControllers: new Map(), activeDirectAudioFileIds: new Map(), reportedUploadFailures: new Set(),
    isProcessingUploads: false, unsavedRecordingId: null, isRecordingInProgress: false, mainWindow: null,
    getAuthToken: async () => token, refreshMainAuthToken: async () => ({ success: false }), ...uploadSafety, writeFileAtomic,
    assessRecordingUpload: async () => ({ allowed: true }), updateRecordingPowerBlocker: () => {}, FATAL_HTTP_STATUSES: new Set([400, 413]),
    API_BASE_URL: 'http://127.0.0.1:3000', ffmpeg: null, axios: { get: vi.fn() }, uploadViaPresignedSas: vi.fn(),
    uploadWithRetryLegacy: vi.fn(async () => { throw new Error('legacy transport must not run'); }),
  };
  const code = ['function captureUploadFailureOnce(', 'function recordingOwner(', 'function readUploadReceipt(', 'function saveUploadOutcome(',
    'async function verifyAcceptedUpload(', 'function removeFromUploadQueue(', 'function updateUploadQueueRetry(', 'async function processPendingUploads(',
    'function sleep(', 'async function pollServerStatus(', 'async function uploadWithRetry(', 'async function tryDirectUpload('].map(extract).join('\n\n');
  const api = vm.runInNewContext(`${code}\n({ processPendingUploads, pollServerStatus });`, context);
  return { ...api, context, queue: () => context.uploadQueueStore.get('pendingUploads'), entry: () => context.historyStore.get('recordings')[0] };
}

describe('verification of an accepted upload without a network', () => {
  it.each(['ENOTFOUND', 'EAI_AGAIN', 'ENETUNREACH', 'ENETDOWN'])('%s on the last check is not a server timeout', async code => {
    const main = mainProcess();
    main.context.axios.get.mockRejectedValueOnce(timeout()).mockRejectedValue(offline(code)); // as in the first event
    expect(await main.pollServerStatus('remote-1', 15, OWNER)).toEqual({ persisted: false, verified: false, error: 'Server confirmation timeout' });
    expect(main.context.axios.get).toHaveBeenCalledTimes(15);
    expect(main.context.Sentry.captureMessage).not.toHaveBeenCalled();
    expect(main.context.log.error).not.toHaveBeenCalled();
  });

  it.each([
    ['a server that does not answer', get => get.mockRejectedValue(timeout())],
    ['a server that answers 503', get => get.mockRejectedValue(Object.assign(new Error('503'), { response: { status: 503 } }))],
    ['a server that never finishes', get => get.mockRejectedValueOnce(offline()).mockResolvedValue({ data: { status: 'RECORDING' } })],
  ])('%s is still reported', async (_name, answer) => {
    const main = mainProcess();
    answer(main.context.axios.get);
    await main.pollServerStatus('remote-1', 15, OWNER);
    expect(main.context.Sentry.captureMessage).toHaveBeenCalledTimes(1);
    expect(main.context.Sentry.captureMessage.mock.calls[0]).toEqual(['Upload verification timeout: remote-1', expect.objectContaining({ level: 'error' })]);
  });

  it('an uploaded recording stays queued through any number of offline passes, is never sent again, and is confirmed afterwards', async () => {
    const main = mainProcess({ retryCount: 9, receipt: true });
    main.context.axios.get.mockRejectedValue(offline());
    for (let pass = 0; pass < 12; pass++) await main.processPendingUploads();
    expect(main.queue()).toHaveLength(1);
    expect(main.entry()).toMatchObject({ uploadStatus: 'pending_verification', audioFileId: 'remote-1' });
    main.context.axios.get.mockReset().mockResolvedValue({ data: { status: 'COMPLETED' } });
    await main.processPendingUploads();
    expect(main.queue()).toEqual([]);
    expect(main.entry()).toMatchObject({ uploadStatus: 'uploaded', audioFileId: 'remote-1' });
    expect(main.context.uploadViaPresignedSas).not.toHaveBeenCalled();
    expect(fs.existsSync(filePath)).toBe(true);
  });
});

describe('a recording that has not been uploaded yet', () => {
  it('is not given up after ten passes without a network and goes up when it is back', async () => {
    const main = mainProcess();
    main.context.uploadViaPresignedSas.mockRejectedValue(offline());
    for (let pass = 0; pass < 12; pass++) await main.processPendingUploads();
    expect(main.queue()).toEqual([expect.objectContaining({ recordId: 'rec', retryCount: 0 })]);
    expect(main.entry().uploadStatus).toBe('pending');

    main.context.uploadViaPresignedSas.mockReset().mockResolvedValue({ mode: 'azure', success: true, audioFileId: 'remote-1' });
    main.context.axios.get.mockResolvedValue({ data: { status: 'PROCESSING' } });
    await main.processPendingUploads();
    expect(main.queue()).toEqual([]);
    expect(main.entry()).toMatchObject({ uploadStatus: 'uploaded', audioFileId: 'remote-1' });
  });

  it('still ends after ten passes when the server answers but the storage name cannot be resolved', async () => {
    const main = mainProcess();
    main.context.uploadViaPresignedSas.mockImplementation(async ({ onSession }) => {
      onSession({ audioFileId: 'remote-1' });
      throw offline();
    });
    for (let pass = 0; pass < 11; pass++) await main.processPendingUploads();
    expect(main.queue()).toEqual([]);
    expect(main.entry()).toMatchObject({ uploadStatus: 'failed', uploadError: 'Upload failed after 10 attempts' });
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('still ends after ten passes when the server is reachable but keeps failing', async () => {
    const main = mainProcess();
    main.context.uploadViaPresignedSas.mockRejectedValue(Object.assign(new Error('connection reset'), { code: 'ECONNRESET' }));
    for (let pass = 0; pass < 11; pass++) await main.processPendingUploads();
    expect(main.queue()).toEqual([]);
    expect(main.entry()).toMatchObject({ uploadStatus: 'failed', uploadError: 'Upload failed after 10 attempts' });
    expect(fs.existsSync(filePath)).toBe(true);
  });
});
