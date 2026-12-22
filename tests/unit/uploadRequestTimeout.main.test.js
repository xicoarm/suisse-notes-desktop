// @vitest-environment node
// ELECTRON-9C: the server answered 408 with an empty body because the upload was
// slower than it waited. The multipart path of the desktop app took that for a
// final rejection: one attempt, then the recording left the queue. The direct
// path and the mobile app already treat 408 as "try again". The real queue and
// upload functions of electron-main.js run here; requests and stores are fakes.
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
const answer = (status, data = '') => Object.assign(new Error(`Request failed with status code ${status}`), { code: 'ERR_BAD_REQUEST', response: { status, statusText: '', data } });

let root, filePath;
beforeEach(async () => {
  root = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'suisse-408-'));
  await fs.promises.mkdir(path.join(root, 'rec'));
  filePath = path.join(root, 'rec', 'audio.webm');
  await fs.promises.writeFile(filePath, Buffer.alloc(64, 7));
});
afterEach(async () => { await fs.promises.rm(root, { recursive: true, force: true }); });

function mainProcess() {
  const context = {
    fs, path, JSON, Date, Promise, Math, Object, Set, Map, Buffer, AbortController, setTimeout: fn => setTimeout(fn, 0),
    setInterval: () => 1, clearInterval: () => {}, console: { log: vi.fn(), warn: vi.fn(), error: vi.fn() },
    require: name => { if (name !== 'form-data') throw new Error(name); return class { append(_n, v) { v?.on?.('error', () => {}); v?.destroy?.(); } getHeaders() { return {}; } }; },
    log: { info: vi.fn(), warn: vi.fn(), error: vi.fn() }, Sentry: { captureMessage: vi.fn(), captureException: vi.fn() },
    historyStore: memoryStore({ recordings: [{ id: 'rec', userId: OWNER, uploadStatus: 'pending', filePath }] }),
    uploadQueueStore: memoryStore({ pendingUploads: [{ recordId: 'rec', filePath, metadata: {}, userId: OWNER, retryCount: 0 }] }),
    getRecordingsPath: () => root, getRecordingPath: id => path.join(root, id), getActiveRecording: () => null,
    inFlightUploads: new Set(), recordingLocks: new Map(), activeAbortControllers: new Map(), activeDirectAudioFileIds: new Map(), reportedUploadFailures: new Set(),
    isProcessingUploads: false, unsavedRecordingId: null, isRecordingInProgress: false, mainWindow: null,
    getAuthToken: async () => token, refreshMainAuthToken: async () => ({ success: false }), ...uploadSafety, writeFileAtomic,
    assessRecordingUpload: async () => ({ allowed: true }), updateRecordingPowerBlocker: () => {}, FATAL_HTTP_STATUSES: new Set([400, 413]),
    API_BASE_URL: 'http://127.0.0.1:3000', ffmpeg: null, app: { getVersion: () => '0.0.0' }, calculateUploadTimeout: () => 1000,
    axios: { get: vi.fn(async () => ({ data: { status: 'PROCESSING' } })), post: vi.fn() },
    tryDirectUpload: async () => ({ handled: false, reason: 'server requested local-storage fallback' }),
  };
  const code = ['function captureUploadFailureOnce(', 'function recordingOwner(', 'function readUploadReceipt(', 'function saveUploadOutcome(',
    'async function verifyAcceptedUpload(', 'function removeFromUploadQueue(', 'function updateUploadQueueRetry(', 'async function processPendingUploads(',
    'function sleep(', 'async function pollServerStatus(', 'async function uploadWithRetry(', 'async function uploadWithRetryLegacy('].map(extract).join('\n\n');
  const api = vm.runInNewContext(`${code}\n({ processPendingUploads, uploadWithRetry });`, context);
  return { ...api, context, post: context.axios.post, queue: () => context.uploadQueueStore.get('pendingUploads'), entry: () => context.historyStore.get('recordings')[0] };
}

describe('408 on the multipart upload', () => {
  it('is tried again and the same recording goes up', async () => {
    const main = mainProcess();
    main.post.mockRejectedValueOnce(answer(408)).mockResolvedValue({ status: 200, data: { success: true, audioFileId: 'remote-1' } });
    expect(await main.uploadWithRetry('rec', filePath, {})).toMatchObject({ success: true, audioFileId: 'remote-1' });
    expect(main.post).toHaveBeenCalledTimes(2);
  });

  it('is not final when every attempt gets it, and is reported once', async () => {
    const main = mainProcess();
    main.post.mockRejectedValue(answer(408));
    expect(await main.uploadWithRetry('rec', filePath, {})).toMatchObject({ success: false, status: 408, canRetry: true });
    expect(main.post).toHaveBeenCalledTimes(4);
    expect(main.context.Sentry.captureException).toHaveBeenCalledTimes(1);
  });

  it('keeps the recording queued, and still ends after ten passes with the audio kept', async () => {
    const main = mainProcess();
    main.post.mockRejectedValue(answer(408));
    await main.processPendingUploads();
    expect(main.queue()).toEqual([expect.objectContaining({ recordId: 'rec', retryCount: 1 })]);
    for (let pass = 0; pass < 10; pass++) await main.processPendingUploads();
    expect(main.queue()).toEqual([]);
    expect(main.entry()).toMatchObject({ uploadStatus: 'failed', uploadError: 'Upload failed after 10 attempts' });
    expect(fs.existsSync(filePath)).toBe(true);
  });
});

it.each([400, 413, 415, 422])('%s stays a final answer after one attempt', async status => {
  const main = mainProcess();
  main.post.mockRejectedValue(answer(status, { error: 'rejected' }));
  expect(await main.uploadWithRetry('rec', filePath, {})).toMatchObject({ success: false, status, canRetry: false });
  expect(main.post).toHaveBeenCalledTimes(1);
});
