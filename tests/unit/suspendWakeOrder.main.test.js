// @vitest-environment node
// ELECTRON-9A: a computer can be asleep before the suspend handler of the main
// process is done. It then finishes after the wake event: it stopped the system
// audio of a running recording, and nobody was told. The real suspend and
// resume handlers of electron-main.js run here.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { EventEmitter } from 'node:events';
const MAIN = fs.readFileSync(path.resolve('src-electron/electron-main.js'), 'utf8').replace(/\r\n/g, '\n');

function between(start, end) {
  const from = MAIN.indexOf(start), to = MAIN.indexOf(end, from);
  if (from < 0 || to <= from) throw new Error(`Boundary changed: ${start}`);
  return MAIN.slice(from, to);
}

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

function mainProcess() {
  const store = { activeSession: { recordId: 'rec' } };
  const sent = vi.fn();
  const context = {
    Date, Promise, setTimeout, clearTimeout,
    powerMonitor: new EventEmitter(), ipcMain: new EventEmitter(),
    log: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
    isRecordingInProgress: true, activeAudioTee: {}, audioTeeStoppedBySuspend: false,
    mainWindow: { isDestroyed: () => false, webContents: { send: sent } },
    getActiveRecording: () => store.activeSession,
    activeRecordingStore: { set: vi.fn((key, value) => { store[key] = value; }) },
    recordCaptureWarning: vi.fn(),
    stopSystemAudio: vi.fn(async () => { context.activeAudioTee = null; return { success: true }; }),
  };
  vm.runInNewContext(between('  // === P0 Data Loss Fix: Power/Suspend Handlers ===', "  powerMonitor.on('lock-screen'"), context);
  return { context, resumes: () => sent.mock.calls.filter(([channel]) => channel === 'recording:resume').map(([, data]) => data) };
}
const settle = () => vi.advanceTimersByTimeAsync(0);

describe('system audio stopped for a sleep', () => {
  it('is told when the computer slept before the suspend handler was done', async () => {
    const { context, resumes } = mainProcess();
    context.powerMonitor.emit('suspend');
    context.powerMonitor.emit('suspend'); // Windows sends it twice
    // Asleep before the window answered. The wake event comes first, then the
    // overdue 3 s limit of the handler.
    context.powerMonitor.emit('resume');
    await settle();
    await vi.advanceTimersByTimeAsync(3000);
    expect(context.stopSystemAudio).toHaveBeenCalledTimes(1);
    expect(resumes()).toEqual([expect.objectContaining({ recordId: 'rec', needsRecovery: true, systemAudioStopped: true })]);
  });

  it('is told once on waking when the handler was done before the sleep, as before', async () => {
    const { context, resumes } = mainProcess();
    context.powerMonitor.emit('suspend');
    context.ipcMain.emit('recording:suspend-ack');
    await settle();
    expect(context.stopSystemAudio).toHaveBeenCalledTimes(1);
    expect(resumes()).toEqual([]);
    context.powerMonitor.emit('resume');
    context.powerMonitor.emit('resume');
    await settle();
    expect(resumes()).toEqual([expect.objectContaining({ systemAudioStopped: true })]);
  });

  it.each(['before', 'after'])('is told when a chunk was saved while it was being stopped, computer asleep %s the stop', async order => {
    const { context, resumes } = mainProcess();
    // The real writer of the entry, called for every saved chunk.
    context.activeRecordingStore.get = context.getActiveRecording;
    vm.runInNewContext(`${between('function updateActiveRecording(', 'function clearActiveRecording(')}; this.save = updateActiveRecording;`, context);
    context.stopSystemAudio.mockImplementation(async () => { context.save('rec', 7, 'user'); context.activeAudioTee = null; });
    context.powerMonitor.emit('suspend');
    context.ipcMain.emit('recording:suspend-ack');
    if (order === 'after') await settle();
    context.powerMonitor.emit('resume');
    await settle();
    expect(resumes()).toEqual([expect.objectContaining({ recordId: 'rec', systemAudioStopped: true })]);
    expect(context.getActiveRecording()).toMatchObject({ recordId: 'rec', chunkCount: 7, needsRecovery: false });
  });

  it('is not told later when the recording had ended before the wake', async () => {
    const { context, resumes } = mainProcess();
    context.powerMonitor.emit('suspend');
    context.ipcMain.emit('recording:suspend-ack');
    await settle();
    context.activeRecordingStore.set('activeSession', null);
    context.powerMonitor.emit('resume');
    await settle();
    context.activeRecordingStore.set('activeSession', { recordId: 'next', needsRecovery: true });
    context.powerMonitor.emit('resume');
    await settle();
    expect(resumes()).toEqual([expect.objectContaining({ recordId: 'next', systemAudioStopped: false })]);
  });

  it('a failure while going to sleep is reported and does not hold back the wake', async () => {
    const { context, resumes } = mainProcess();
    context.activeRecordingStore.set.mockImplementationOnce(() => { throw new Error('state not written'); });
    context.powerMonitor.emit('suspend');
    context.ipcMain.emit('recording:suspend-ack');
    await settle();
    expect(context.log.error).toHaveBeenCalledTimes(1);
    context.powerMonitor.emit('suspend');
    context.ipcMain.emit('recording:suspend-ack');
    context.powerMonitor.emit('resume');
    await settle();
    expect(resumes()).toHaveLength(1);
  });
});
