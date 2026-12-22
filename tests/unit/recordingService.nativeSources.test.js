import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

vi.mock('../../src/boot/sentry', () => ({ captureMessage: vi.fn() }));
const deferred = () => { let resolve; const promise = new Promise(yes => { resolve = yes; }); return { promise, resolve }; };
const tick = async () => { for (let i = 0; i < 35; i++) await Promise.resolve(); };
const blob = value => ({ size: 1, arrayBuffer: async () => Uint8Array.of(value).buffer });
let service, store, bridge, recorders, mic, system, events, mixedStartError;
const previousApi = window.electronAPI;

class Stream {
  constructor(tracks = []) { this.tracks = tracks; }
  getTracks() { return this.tracks; }
  getAudioTracks() { return this.tracks; }
  getVideoTracks() { return []; }
}
function source(name) {
  return new Stream([{ kind: 'audio', name, label: name, enabled: true, readyState: 'live',
    getSettings: () => ({ deviceId: name, sampleRate: 48000, channelCount: 1 }),
    stop: vi.fn(() => events.push(['track-stop', name])),
  }]);
}
class Context {
  constructor() { this.state = 'running'; }
  createAnalyser() { return { fftSize: 256, frequencyBinCount: 128, getByteFrequencyData: values => values.fill(40) }; }
  createMediaStreamSource(stream) { return { connect() {
    if (stream.getTracks()[0].failConnect) throw new Error('Source graph connection failed');
  }, disconnect() {} }; }
  createMediaStreamDestination() { return { stream: source('mixed') }; }
  addEventListener() {}
  removeEventListener() {}
  resume() { return Promise.resolve(); }
  close() { this.state = 'closed'; return Promise.resolve(); }
}
class Recorder {
  static isTypeSupported() { return true; }
  constructor(stream) { this.stream = stream; this.state = 'inactive'; this.kind = stream.getAudioTracks()[0].name; recorders.push(this); }
  start(slice) {
    if (this.kind === 'mixed' && mixedStartError) throw new Error(mixedStartError);
    this.state = 'recording'; this.slice = slice; events.push(['start', this.kind]); this.onstart?.();
  }
  data(value = 99) { this.ondataavailable?.({ target: this, data: blob(value) }); }
  stop() {
    this.state = 'inactive';
    if (!this.delayStop) queueMicrotask(() => { this.data(); this.onstop?.(); });
  }
  pause() { this.state = 'paused'; }
  resume() { this.state = 'recording'; }
  requestData() { this.data(77); }
}

beforeEach(async () => {
  vi.resetModules();
  vi.useFakeTimers({ toFake: ['Date', 'performance', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
  recorders = []; events = []; mixedStartError = null;
  mic = source('microphone'); system = source('system');
  bridge = Object.fromEntries(['beginSource', 'markSourceStarted', 'saveSourceChunk', 'endSource', 'setUnsavedAudio', 'setInProgress', 'setProcessing', 'saveMetadata']
    .map(method => [method, vi.fn(async (...args) => { events.push([method, ...args]); return { success: true }; })]));
  window.electronAPI = { recording: bridge, systemAudio: {
    stop: vi.fn(async () => ({ success: true })), setPaused: vi.fn(async () => ({ success: true })),
  } };
  vi.stubGlobal('MediaRecorder', Recorder); vi.stubGlobal('MediaStream', Stream);
  window.AudioContext = window.webkitAudioContext = Context;
  navigator.mediaDevices = { getUserMedia: vi.fn(async () => mic), addEventListener() {}, removeEventListener() {}, enumerateDevices: async () => [] };
  store = {
    recordId: 'e9379c79-f245-4b9e-adcd-a51938387c2c', isRecording: false, isPaused: false, recordingInterrupted: false,
    chunkSaveErrors: 0, chunkIndex: 0, chunkSaveErrorWarning: false,
    startRecording: vi.fn(async () => ({ success: true })),
    confirmCaptureStarted: vi.fn(() => { store.isRecording = true; }),
    pauseRecording: vi.fn(() => { store.isRecording = false; store.isPaused = true; }),
    resumeRecording: vi.fn(() => { store.isRecording = true; store.isPaused = false; }),
    stopRecording: vi.fn(async () => { store.isRecording = false; return { success: true, filePath: 'audio.webm' }; }),
    saveChunk: vi.fn(async () => ({ success: true })), updateDuration: vi.fn(),
    setError: vi.fn(message => { store.error = message; store.isRecording = false; }), reset: vi.fn(), handleRecordingDeath: vi.fn(),
  };
  service = await import('../../src/services/recordingService');
});

afterEach(async () => {
  await service.cancelRecording(store);
  vi.clearAllTimers(); vi.useRealTimers(); vi.unstubAllGlobals();
  window.electronAPI = previousApi;
});

const start = (options = {}) => service.startRecording({ recordingStore: store, authStore: null,
  systemAudioEnabled: false, isAutoSplitting: { value: false }, ...options });
const nativeMic = () => recorders.find(recorder => recorder.kind === 'microphone');

describe('desktop native source lifecycle integration', () => {
  it('marks native mode before capture and uses one precise timeline before mixing', async () => {
    const reserved = deferred(), marked = deferred();
    bridge.beginSource.mockImplementationOnce(() => reserved.promise);
    bridge.markSourceStarted.mockImplementationOnce(() => marked.promise);
    const captureSystemAudio = vi.fn(async () => system);
    const starting = start({ systemAudioEnabled: true, captureSystemAudio });
    await tick();
    expect(store.startRecording).toHaveBeenCalledWith(null, { deferCaptureStart: true, captureMode: 'native-sources-v1' });
    expect(recorders).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(200);
    reserved.resolve({ success: true });
    await tick();
    expect(events.filter(event => event[0] === 'start').map(event => event[1])).toEqual(['microphone']);
    expect(bridge.markSourceStarted.mock.calls[0][2].startOffsetMs).toBe(0);
    await vi.advanceTimersByTimeAsync(17);
    marked.resolve({ success: true });
    expect(await starting).toMatchObject({ success: true });
    expect(captureSystemAudio).toHaveBeenCalledWith(store.recordId, 17);
    expect(events.filter(event => event[0] === 'start').map(event => event[1])).toEqual(['microphone', 'system', 'mixed']);
    expect(bridge.markSourceStarted.mock.calls[1][2].startOffsetMs).toBe(17);
    expect(service.getActiveRecordingOffsetMs()).toBe(17);
    expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledTimes(1);
  });

  it('withholds combine and shared-track teardown until the native final write completes', async () => {
    await start();
    const finalWrite = deferred();
    bridge.saveSourceChunk.mockImplementationOnce(() => finalWrite.promise);
    const stopped = service.stopRecording(store);
    await tick();
    expect(nativeMic().state).toBe('inactive');
    expect(store.stopRecording).not.toHaveBeenCalled();
    expect(mic.getTracks()[0].stop).not.toHaveBeenCalled();
    finalWrite.resolve({ success: true });
    expect(await stopped).toMatchObject({ success: true });
    expect(bridge.endSource).toHaveBeenCalledWith(store.recordId, expect.any(String), expect.objectContaining({ chunkCount: 1 }));
    expect(mic.getTracks()[0].stop).toHaveBeenCalled();
    expect(store.stopRecording).toHaveBeenCalledTimes(1);
  });

  it('shows the first PCM stop failure and enables recovery on the first explicit retry only after native writes drain', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => true });
    const finalWrite = deferred();
    bridge.saveSourceChunk.mockImplementationOnce(() => finalWrite.promise);
    window.electronAPI.systemAudio.stop.mockResolvedValueOnce({ success: false, error: 'PCM disk drain failed' });
    const stopping = service.stopRecording(store);
    await tick();
    expect(store.stopRecording).not.toHaveBeenCalled();
    expect(mic.getTracks()[0].stop).not.toHaveBeenCalled();
    finalWrite.resolve({ success: true });
    expect(await stopping).toMatchObject({ success: false, requiresRecovery: true, error: 'PCM disk drain failed' });
    expect(store.finalizationRecoveryNeeded).toBe(true);
    expect(store.setError).toHaveBeenCalledWith('PCM disk drain failed');
    expect(store.stopRecording).not.toHaveBeenCalled();
    expect(bridge.endSource).toHaveBeenCalledWith(store.recordId, expect.any(String), expect.objectContaining({ chunkCount: 1 }));
    // This is the user's Retry Saving action. The store already sees the
    // recovery flag, so it needs no additional failed combine to discover it.
    expect(await service.stopRecording(store)).toMatchObject({ success: true });
    expect(store.finalizationRecoveryNeeded).toBe(true);
    expect(store.stopRecording).toHaveBeenCalledTimes(1);
  });

  it('keeps native audio retryable when the mixed recorder never starts', async () => {
    mixedStartError = 'Mixed encoder failed to start';
    expect(await start()).toMatchObject({ success: false, partialRecovery: true, recordId: store.recordId });
    expect(store.reset).not.toHaveBeenCalled();
    expect(bridge.saveSourceChunk).toHaveBeenCalledTimes(1);
    expect(store.saveChunk).not.toHaveBeenCalled();
    expect(await service.stopRecording(store)).toMatchObject({ success: true });
    expect(store.stopRecording).toHaveBeenCalledTimes(1);
  });

  it('keeps startup rollback as the sole owner when a native start marker fails', async () => {
    bridge.markSourceStarted.mockResolvedValue({ success: false, error: 'Cannot save source start' });
    const emergency = vi.fn(() => service.stopRecording(store));
    service.addEventListener('chunkSaveFailure', emergency);
    expect(await start()).toMatchObject({ success: false, unsavedAudio: true, partialRecovery: true });
    expect(emergency).not.toHaveBeenCalled();
    expect(store.stopRecording).not.toHaveBeenCalled();
    expect(store.reset).not.toHaveBeenCalled();
    service.removeEventListener('chunkSaveFailure', emergency);
  });

  it('drains a started mixed recorder before releasing sources after a later startup failure', async () => {
    store.confirmCaptureStarted.mockImplementation(() => { throw new Error('Startup interrupted'); });
    const finalWrite = deferred(); store.saveChunk.mockImplementationOnce(() => finalWrite.promise);
    const starting = start();
    await tick();
    expect(mic.getTracks()[0].stop).not.toHaveBeenCalled();
    finalWrite.resolve({ success: true });
    expect(await starting).toMatchObject({ success: false, partialRecovery: true });
    expect(store.saveChunk).toHaveBeenCalledTimes(1);
    expect(mic.getTracks()[0].stop).toHaveBeenCalled();
    expect(await service.stopRecording(store)).toMatchObject({ success: true });
  });

  it('retains a failed native write, blocks combine/new capture, and retries the same recording', async () => {
    await start();
    bridge.saveSourceChunk.mockResolvedValue({ success: false, diskFull: true, code: 'ENOSPC', error: 'Native disk full' });
    nativeMic().data(12);
    await tick();
    const failed = await service.stopRecording(store);
    expect(failed).toMatchObject({ success: false, unsavedAudio: true, diskFull: true });
    expect(store.stopRecording).not.toHaveBeenCalled();
    expect((await start()).success).toBe(false);
    expect(bridge.setUnsavedAudio).toHaveBeenCalledWith(store.recordId);
    bridge.saveSourceChunk.mockResolvedValue({ success: true });
    expect(await service.stopRecording(store)).toMatchObject({ success: true });
    expect(store.stopRecording).toHaveBeenCalledTimes(1);
    expect(bridge.setUnsavedAudio).toHaveBeenLastCalledWith(null);
  });

  it('replaces the native source before releasing the previous shared microphone and preserves mute', async () => {
    await start();
    service.toggleMicMute();
    expect(nativeMic().stream.getAudioTracks()[0].enabled).toBe(false);
    const next = source('replacement');
    navigator.mediaDevices.getUserMedia.mockResolvedValue(next);
    const finalWrite = deferred();
    bridge.saveSourceChunk.mockImplementationOnce(() => finalWrite.promise);
    const switching = service.switchMicrophoneStream('replacement', { skipVerify: true });
    await tick();
    expect(recorders.find(recorder => recorder.kind === 'replacement').state).toBe('recording');
    expect(next.getTracks()[0].enabled).toBe(false);
    expect(mic.getTracks()[0].stop).not.toHaveBeenCalled();
    finalWrite.resolve({ success: true });
    expect(await switching).toMatchObject({ success: true });
    expect(mic.getTracks()[0].stop).toHaveBeenCalled();
    expect(next.getTracks()[0].stop).not.toHaveBeenCalled();
  });

  it('ends sources for pause, excludes paused time, and opens fresh epochs on resume', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    await vi.advanceTimersByTimeAsync(250);
    expect(await service.pauseRecording(store)).toEqual({ success: true });
    expect(bridge.endSource.mock.calls.every(call => call[2].endOffsetMs === 250)).toBe(true);
    await vi.advanceTimersByTimeAsync(2000);
    expect(service.getActiveRecordingOffsetMs()).toBe(250);
    expect(await service.resumeRecording(store, { value: false })).toEqual({ success: true });
    expect(bridge.beginSource).toHaveBeenCalledTimes(4);
    expect(bridge.markSourceStarted.mock.calls.slice(2).every(call => call[2].startOffsetMs === 250)).toBe(true);
    await vi.advanceTimersByTimeAsync(100);
    expect(service.getActiveRecordingOffsetMs()).toBe(350);
    expect(recorders.filter(recorder => recorder.kind === 'mixed')).toHaveLength(1);
  });

  it.each(['beginSource', 'markSourceStarted'])('resumes PCM with the shared clock before a delayed native %s acknowledgement', async method => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => true });
    await vi.advanceTimersByTimeAsync(400);
    await service.pauseRecording(store);
    await vi.advanceTimersByTimeAsync(5000);
    const gate = deferred(); bridge[method].mockImplementationOnce(() => gate.promise);
    window.electronAPI.systemAudio.setPaused.mockClear();
    const resuming = service.resumeRecording(store, { value: false });
    await tick();
    expect(window.electronAPI.systemAudio.setPaused).toHaveBeenCalledTimes(1);
    expect(window.electronAPI.systemAudio.setPaused).toHaveBeenCalledWith(false);
    expect(store.resumeRecording).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2000);
    expect(service.getActiveRecordingOffsetMs()).toBe(2400);
    if (method === 'beginSource') expect(recorders.filter(recorder => recorder.kind === 'microphone')).toHaveLength(1);
    gate.resolve({ success: true });
    expect(await resuming).toEqual({ success: true });
    expect(bridge.markSourceStarted.mock.calls.at(-1)[2].startOffsetMs).toBe(method === 'beginSource' ? 2400 : 400);
    expect(window.electronAPI.systemAudio.setPaused).toHaveBeenCalledTimes(1);
    expect(store.resumeRecording).toHaveBeenCalledTimes(1);
  });

  it.each(['microphone', 'system'])('keeps the previous native %s if the replacement graph cannot connect', async kind => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    const next = source('broken-replacement');
    next.getTracks()[0].failConnect = true;
    navigator.mediaDevices.getUserMedia.mockResolvedValue(next);
    const result = kind === 'microphone'
      ? await service.switchMicrophoneStream('broken-replacement', { skipVerify: true })
      : await service.addSystemAudioStream(next);
    expect(kind === 'microphone' ? result.success : result).toBe(false);
    expect(bridge.beginSource).toHaveBeenCalledTimes(2);
    expect(recorders.find(recorder => recorder.kind === kind).state).toBe('recording');
    expect(service.getState().nativeSources.phase).toBe('open');
    expect(store.setError).not.toHaveBeenCalled();
    expect((kind === 'microphone' ? mic : system).getTracks()[0].stop).not.toHaveBeenCalled();
  });

  it('allows a system source removal to supersede a pending replacement without emergency stopping', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    const reserved = deferred(); bridge.beginSource.mockImplementationOnce(() => reserved.promise);
    const next = source('superseded-system');
    const replacing = service.addSystemAudioStream(next);
    await tick();
    const removing = service.removeSystemAudioStream();
    reserved.resolve({ success: true });
    expect(await replacing).toBe(false);
    expect(await removing).toBe(true);
    expect(service.getState().nativeSources.phase).toBe('open');
    expect(nativeMic().state).toBe('recording');
    expect(store.setError).not.toHaveBeenCalled();
    expect(recorders.find(recorder => recorder.kind === 'superseded-system')).toBeUndefined();
  });

  it('allows stop to supersede a pending pause without reporting a native capture failure', async () => {
    await start();
    const pausing = service.pauseRecording(store);
    const stopping = service.stopRecording(store);
    await pausing;
    expect(await stopping).toMatchObject({ success: true });
    expect(store.setError).not.toHaveBeenCalled();
    expect(service.getState().nativeSources.phase).toBe('closed');
  });

  it('waits for the system resume acknowledgement when stop overtakes resume without reviving the store', async () => {
    await start();
    await service.pauseRecording(store);
    const resumed = deferred(); window.electronAPI.systemAudio.setPaused.mockImplementationOnce(() => resumed.promise);
    const resuming = service.resumeRecording(store, { value: false });
    await tick();
    const stopping = service.stopRecording(store);
    await tick();
    expect(store.stopRecording).not.toHaveBeenCalled();
    resumed.resolve({ success: true });
    expect(await resuming).toMatchObject({ success: false });
    expect(await stopping).toMatchObject({ success: true });
    expect(store.resumeRecording).not.toHaveBeenCalled();
    expect(service.getState().nativeSources.phase).toBe('closed');
  });

  it('reports a failed PCM resume after settling native reservation and never revives the paused store', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => true });
    await service.pauseRecording(store);
    const gate = deferred(); bridge.beginSource.mockImplementationOnce(() => gate.promise);
    window.electronAPI.systemAudio.setPaused.mockResolvedValueOnce({ success: false, error: 'PCM resume failed' });
    const resuming = service.resumeRecording(store, { value: false });
    await tick();
    expect(store.resumeRecording).not.toHaveBeenCalled();
    gate.resolve({ success: true });
    expect(await resuming).toMatchObject({ success: false, error: 'PCM resume failed' });
    expect(store.setError).toHaveBeenCalledWith('PCM resume failed');
    expect(store.resumeRecording).not.toHaveBeenCalled();
    await tick();
  });

  it('retires an ended device without stopping the other source, then re-acquires independently', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    const recorder = nativeMic();
    mic.getTracks()[0].readyState = 'ended';
    recorder.state = 'inactive'; recorder.data(31); recorder.onstop();
    await tick();
    expect(service.getState().nativeSources.phase).toBe('open');
    expect(recorders.find(item => item.kind === 'system').state).toBe('recording');
    expect(bridge.saveMetadata).toHaveBeenCalledWith(store.recordId, expect.objectContaining({ captureWarnings: ['microphone-disconnected'] }));
    const next = source('replacement'); navigator.mediaDevices.getUserMedia.mockResolvedValue(next);
    expect(await service.switchMicrophoneStream('replacement', { skipVerify: true })).toMatchObject({ success: true });
    expect(recorders.find(item => item.kind === 'replacement').state).toBe('recording');
  });

  // 30.11.2026: a microphone lost during a pause made the resume click end the
  // whole recording ("Native source has no live audio track").
  it.each([true, false])('resumes after the microphone was lost during the pause (another one present: %s)', async present => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    await service.pauseRecording(store);
    const track = mic.getTracks()[0];
    track.readyState = 'ended';
    track.onended();
    await vi.advanceTimersByTimeAsync(4000);
    const next = source('replacement');
    navigator.mediaDevices.getUserMedia.mockResolvedValue(next);
    navigator.mediaDevices.enumerateDevices = async () => (present ? [{ kind: 'audioinput', deviceId: 'replacement', groupId: 'other', label: 'replacement' }] : []);
    expect(await service.resumeRecording(store, { value: false })).toEqual({ success: true });
    await tick();
    expect(store.setError).not.toHaveBeenCalled();
    expect(store.isRecording).toBe(true);
    expect(service.getState()).toMatchObject({ isRecording: true, nativeSources: { phase: 'open', fatalError: null } });
    expect(recorders.filter(recorder => recorder.kind === 'system').at(-1).state).toBe('recording');
    expect(recorders.find(recorder => recorder.kind === 'replacement')?.state).toBe(present ? 'recording' : undefined);
    expect(bridge.saveMetadata).toHaveBeenCalledWith(store.recordId, expect.objectContaining({ captureWarnings: ['microphone-disconnected'] }));
    expect(service.getMicHealthState().reasonCode).toBe('track_ended'); // told until a microphone is proven
    expect(await service.stopRecording(store)).toMatchObject({ success: true });
  });

  describe('a recording that the app itself ends', () => {
    const stoppedByApp = vi.fn();
    const failure = { success: false, error: 'EIO: disk', code: 'EIO' };
    const begin = async () => {
      stoppedByApp.mockReset();
      service.addEventListener('stoppedByApp', stoppedByApp);
      await start();
    };
    it('is announced once, whatever else fails afterwards, and is still saved when telling fails', async () => {
      await begin();
      stoppedByApp.mockImplementation(() => { throw new Error('no notification'); });
      bridge.saveSourceChunk.mockResolvedValueOnce(failure);
      store.saveChunk.mockResolvedValueOnce(failure);
      nativeMic().data();
      recorders.find(recorder => recorder.kind === 'mixed').data();
      await tick();
      await service.stopRecording(store); // the app's own stop, still under way
      expect(await service.stopRecording(store)).toMatchObject({ success: true }); // the retry
      expect(stoppedByApp).toHaveBeenCalledTimes(1);
      expect(stoppedByApp).toHaveBeenCalledWith({ limitReached: false });
      expect(store.stopRecording).toHaveBeenCalled();
    });
    it('is announced again for the next recording', async () => {
      await begin();
      for (let i = 1; i <= 2; i++) {
        bridge.saveSourceChunk.mockResolvedValueOnce(failure);
        nativeMic().data();
        await tick();
        expect(stoppedByApp).toHaveBeenCalledTimes(i);
        await service.cancelRecording(store);
        recorders = []; mic = source('microphone');
        if (i === 1) await start();
      }
    });
    it('a stop pressed by the person announces nothing, also when the last audio cannot be saved', async () => {
      await begin();
      bridge.saveSourceChunk.mockResolvedValue(failure);
      store.saveChunk.mockResolvedValue(failure);
      expect(await service.stopRecording(store)).toMatchObject({ success: false });
      await tick();
      expect(stoppedByApp).not.toHaveBeenCalled();
    });
    it('a plain stop and a discard by the person announce nothing', async () => {
      await begin();
      expect(await service.stopRecording(store)).toMatchObject({ success: true });
      recorders = []; mic = source('microphone');
      await start();
      store.saveChunk.mockResolvedValue(failure);
      recorders.find(recorder => recorder.kind === 'mixed').data();
      await service.cancelRecording(store);
      expect(stoppedByApp).not.toHaveBeenCalled();
    });
  });

  it('does not revive a pending native reservation after explicit cancellation', async () => {
    const reserved = deferred(); bridge.beginSource.mockImplementationOnce(() => reserved.promise);
    const starting = start(); await tick();
    const cancelling = service.cancelRecording(store);
    reserved.resolve({ success: true });
    await cancelling;
    expect(await starting).toMatchObject({ success: false, cancelled: true });
    expect(recorders).toHaveLength(0);
    expect(store.stopRecording).not.toHaveBeenCalled();
  });

  it('flushes every native source as well as the mixed comparison output', async () => {
    await start({ systemAudioEnabled: true, captureSystemAudio: async () => system });
    expect(await service.flushRecordingData()).toEqual({ flushed: true, timedOut: false });
    expect(bridge.saveSourceChunk).toHaveBeenCalledTimes(2);
    expect(store.saveChunk).toHaveBeenCalledTimes(1);
  });

  // ELECTRON-7K/7M/7Q: the computer goes to sleep while a source write is on
  // its way. On Windows clocks and running timers count the sleep: on waking,
  // the save call's own limit has passed and the waiting audio looks old.
  describe('a source write on its way when the computer goes to sleep', () => {
    let failures, onFailure, asleepMs;
    beforeEach(() => {
      failures = []; asleepMs = 0;
      onFailure = data => { if (data) failures.push(data); };
      service.addEventListener('chunkSaveFailure', onFailure);
      window.AudioContext = window.webkitAudioContext = class extends Context {
        get currentTime() { return (performance.now() - asleepMs) / 1000; }
      };
      // The real limit of the preload script around the real call names.
      const preload = fs.readFileSync(path.resolve('src-electron/electron-preload.js'), 'utf8');
      const source = preload.slice(preload.indexOf('function withTimeout('), preload.indexOf('function finalizationTimeoutMs('));
      const withTimeout = new Function(`${source}; return withTimeout;`)();
      const limit = Number(/ save: (\d+),/.exec(preload)[1]);
      window.electronAPI.recording = { ...bridge };
      for (const name of ['beginSource', 'markSourceStarted', 'saveSourceChunk', 'endSource']) {
        window.electronAPI.recording[name] = (...args) => withTimeout(bridge[name](...args), limit, name);
      }
    });
    afterEach(() => { service.removeEventListener('chunkSaveFailure', onFailure); });

    // Nothing runs for the whole time; then every overdue timer runs once.
    async function sleepFor(ms) {
      asleepMs += ms;
      setTimeout.clock.jump(ms);
      await tick();
    }
    async function startAndBlockNextWrite() {
      expect(await start()).toMatchObject({ success: true });
      await vi.advanceTimersByTimeAsync(5000);
      const write = deferred();
      bridge.saveSourceChunk.mockImplementationOnce(() => write.promise);
      nativeMic().data(11);
      await vi.advanceTimersByTimeAsync(500);
      expect(bridge.saveSourceChunk).toHaveBeenCalledTimes(1);
      return write;
    }
    const saved = () => bridge.saveSourceChunk.mock.calls.map(call => [call[3], call[2][0]]);

    it('keeps recording, and stores the same audio again under the same number', async () => {
      const write = await startAndBlockNextWrite();
      await sleepFor(27000);
      write.resolve({ success: true }); // the first answer arrives late
      nativeMic().data(12);
      await vi.advanceTimersByTimeAsync(20000);
      expect(failures).toEqual([]);
      expect(nativeMic().state).toBe('recording');
      expect(service.getState().nativeSources).toMatchObject({ phase: 'open', fatalError: null, pendingBytes: 0 });
      expect(saved()).toEqual([[0, 11], [0, 11], [1, 12]]);
    });

    it('keeps recording when the next audio arrives before any timer has run', async () => {
      const write = await startAndBlockNextWrite();
      asleepMs += 27000;
      vi.setSystemTime(Date.now() + 27000);
      const now = performance.now.bind(performance);
      vi.spyOn(performance, 'now').mockImplementation(() => now() + 27000);
      nativeMic().data(12);
      await tick();
      expect(failures).toEqual([]);
      expect(nativeMic().state).toBe('recording');
      write.resolve({ success: true });
      await tick();
      expect(saved()).toEqual([[0, 11], [1, 12]]);
    });

    it('stops when the disk is still blocked 10s after waking', async () => {
      await startAndBlockNextWrite();
      bridge.saveSourceChunk.mockImplementation(() => new Promise(() => {}));
      await sleepFor(27000);
      await vi.advanceTimersByTimeAsync(9000);
      expect(failures).toEqual([]);
      await vi.advanceTimersByTimeAsync(1500);
      expect(failures).toEqual([expect.objectContaining({ nativeSource: true, error: expect.stringContaining('timed out') })]);
      expect(nativeMic().state).toBe('inactive');
    });

    it('stops as before when the disk is blocked without any sleep, and does not try again', async () => {
      await startAndBlockNextWrite();
      await vi.advanceTimersByTimeAsync(9400);
      expect(failures).toEqual([]);
      await vi.advanceTimersByTimeAsync(200);
      expect(failures).toEqual([expect.objectContaining({ nativeSource: true, error: expect.stringContaining('timed out') })]);
      expect(nativeMic().state).toBe('inactive');
      expect(saved()[1]).not.toEqual([0, 11]);
    });

    it('stops at once when the disk answers with an error after waking', async () => {
      await startAndBlockNextWrite();
      bridge.saveSourceChunk.mockResolvedValue({ success: false, error: 'disk full', code: 'ENOSPC', diskFull: true });
      await sleepFor(27000);
      expect(failures).toEqual([expect.objectContaining({ nativeSource: true, diskFull: true })]);
      expect(saved().slice(0, 2)).toEqual([[0, 11], [0, 11]]);
    });
  });
});
