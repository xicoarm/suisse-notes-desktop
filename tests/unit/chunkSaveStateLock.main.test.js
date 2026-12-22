// @vitest-environment node
// ELECTRON-9E: a scanner held active-recording.json for a moment, the rename of
// that small state file failed with EPERM, and a chunk that was already durable
// was reported as not saved. The real save handler of electron-main.js runs here
// on a real folder; only the state store is a stand-in.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { writeFileAtomic } = require('../../src-electron/durable-files');
const MAIN = fs.readFileSync(path.resolve('src-electron/electron-main.js'), 'utf8').replace(/\r\n/g, '\n');

function between(start, end) {
  const from = MAIN.indexOf(start), to = MAIN.indexOf(end, from);
  if (from < 0 || to <= from) throw new Error(`Boundary changed: ${start}`);
  return MAIN.slice(from, to);
}
const failure = code => Object.assign(new Error(`${code}: rename active-recording.json`), { code });

let root;
beforeEach(async () => { root = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'suisse-state-lock-')); });
afterEach(async () => { await fs.promises.rm(root, { recursive: true, force: true }); });

function saveHandler(write = writeFileAtomic) {
  let handler;
  const store = { data: { activeSession: { recordId: 'rec', startedAt: 'start', chunkCount: 0 } }, set: vi.fn() };
  store.set.mockImplementation((key, value) => { store.data[key] = value; });
  const context = {
    fs, path, Buffer, Date, console: { log: vi.fn(), error: vi.fn() }, log: { warn: vi.fn() },
    ipcMain: { handle: (_name, fn) => { handler = fn; } },
    validateRecordId: id => id, validateExtension: ext => ext, validateChunkIndex: index => index, validateUserId: id => id,
    withRecordingLock: (_id, fn) => fn(), getRecordingPath: id => path.join(root, id), getChunksPath: id => path.join(root, id, 'chunks'),
    writeFileAtomic: write, EBML_HEADER_MAGIC: Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), WEBM_CLUSTER_MAGIC: Buffer.from([0x1f, 0x43, 0xb6, 0x75]),
    activeRecordingStore: { get: key => store.data[key], set: store.set },
  };
  vm.runInNewContext(between('function updateActiveRecording(', 'function clearActiveRecording(') +
    between("ipcMain.handle('recording:saveChunk'", '// Rotate source batches only.'), context);
  return { store, context, save: (bytes, index) => handler({}, 'rec', bytes, index, '.webm', 'user') };
}
const files = () => fs.readdirSync(path.join(root, 'rec', 'chunks')).sort();

describe('saving a chunk while the recording state file is locked', () => {
  it.each(['EPERM', 'EACCES', 'EBUSY'])('%s on the state file: the chunk is saved and acknowledged once, the state follows', async code => {
    const { store, save } = saveHandler();
    store.set.mockImplementationOnce(() => { throw failure(code); });

    expect(await save([1, 2, 3], 0)).toMatchObject({ success: true, chunkIndex: 0 });
    expect(store.data.activeSession).toMatchObject({ recordId: 'rec', chunkCount: 0 });
    expect(await save([4, 5], 1)).toMatchObject({ success: true, chunkIndex: 1 });

    expect(files()).toEqual(['chunk_0.webm', 'chunk_1.webm']);
    expect([...fs.readFileSync(path.join(root, 'rec', 'chunks', 'chunk_0.webm'))]).toEqual([1, 2, 3]);
    expect(store.data.activeSession).toMatchObject({ recordId: 'rec', startedAt: 'start', chunkCount: 2 });
  });

  it('a left over entry of another recording gives the new one no start time', async () => {
    const { store, save } = saveHandler();
    store.data.activeSession = { recordId: 'finished', startedAt: 'long ago', chunkCount: 9 };
    await save([1], 0);
    expect(store.data.activeSession).toMatchObject({ recordId: 'rec', chunkCount: 1 });
    expect(Date.parse(store.data.activeSession.startedAt)).toBeGreaterThan(Date.now() - 60000);
  });

  it('a full disk on the state file still fails the save, as before', async () => {
    const { store, save } = saveHandler();
    store.set.mockImplementationOnce(() => { throw failure('ENOSPC'); });
    expect(await save([1], 0)).toMatchObject({ success: false, code: 'ENOSPC' });
  });

  it.each(['EPERM', 'ENOSPC'])('%s on the audio itself still fails the save, as before', async code => {
    const { store, save } = saveHandler(async () => { throw failure(code); });
    expect(await save([1], 0)).toMatchObject({ success: false, code });
    expect(store.set).not.toHaveBeenCalled();
  });
});
