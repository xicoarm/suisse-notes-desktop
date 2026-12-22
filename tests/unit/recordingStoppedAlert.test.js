// @vitest-environment node
// When the app itself ended a recording, only the app window said so. In a
// meeting that window is behind the meeting app. The real safety net, preload
// line and main-process handler run here; the recording service, the window and
// the notification are stand-ins.
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import vm from 'node:vm';

const h = vi.hoisted(() => ({ listeners: {}, store: { isRecording: true, isPaused: false } }));
vi.mock('quasar', () => ({ Notify: { create: vi.fn() } }));
vi.mock('../../src/boot/i18n', () => ({ i18n: { global: { t: (key, params) => `${key}|${params.time}` } } }));
vi.mock('../../src/services/recordingService', () => ({
  addEventListener: (event, callback) => { (h.listeners[event] ||= []).push(callback); },
}));
vi.mock('../../src/stores/recording', () => ({ useRecordingStore: () => h.store }));
vi.mock('../../src/stores/recordings-history', () => ({ useRecordingsHistoryStore: () => ({}) }));
vi.mock('../../src/utils/platform', () => ({ isElectron: () => true }));
vi.mock('../../src/boot/sentry', () => ({ captureMessage: vi.fn() }));
vi.mock('../../src/composables/useSystemAudio', () => ({ stopSystemAudioRebindMonitor: vi.fn() }));
import { initRecordingSafetyNet } from '../../src/services/recordingSafetyNet';

const { createMicrophoneAlert } = createRequire(import.meta.url)('../../src-electron/microphone-alert');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const MAIN = read('src-electron/electron-main.js');
const between = (start, end) => {
  const from = MAIN.indexOf(start), to = MAIN.indexOf(end, from);
  if (from < 0 || to <= from) throw new Error(`Boundary changed: ${start}`);
  return MAIN.slice(from, to);
};
const stoppedByApp = (limitReached = false) => (h.listeners.stoppedByApp || []).forEach(callback => callback({ limitReached }));

let main, state, shown;
beforeAll(() => {
  globalThis.window = { electronAPI: { system: {
    onCaptureWarning: vi.fn(), onRecordingRecovered: vi.fn(), onSuspend: vi.fn(), onResume: vi.fn(),
    showRecordingStopped: alert => main.call('system:showRecordingStopped', alert),
  } } };
  initRecordingSafetyNet();
});
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 15, 11, 33, 3) });
  shown = [];
  state = { focused: false, visible: true, minimized: false };
  class Notification extends EventEmitter {
    static isSupported() { return true; }
    constructor(options) { super(); this.options = options; this.close = vi.fn(); }
    show() { if (state.broken) throw new Error('no notifications'); shown.push(this); }
  }
  const handlers = {};
  const context = {
    Notification, createMicrophoneAlert, app: Object.assign(new EventEmitter(), { dock: null }),
    log: { info: vi.fn(), warn: vi.fn() }, ipcMain: { handle: (name, handler) => { handlers[name] = handler; } },
    isRecordingInProgress: true, updateRecordingPowerBlocker: vi.fn(), createRecordingTray: vi.fn(), destroyRecordingTray: vi.fn(),
    mainWindow: Object.assign(new EventEmitter(), {
      isDestroyed: () => false, isFocused: () => state.focused, isVisible: () => state.visible, isMinimized: () => state.minimized,
      flashFrame: vi.fn(), restore: vi.fn(), show: vi.fn(), focus: vi.fn(), webContents: { send: vi.fn() },
    }),
  };
  vm.runInNewContext(between('const microphoneAlert = createMicrophoneAlert', '// Resolve preload path') +
    between("ipcMain.handle('recording:setInProgress'", "ipcMain.handle('recording:setUnsavedAudio'"), context);
  main = { window: context.mainWindow, call: async (name, ...args) => handlers[name]({}, ...args) };
});

describe('system notification when the app ended a recording', () => {
  it.each([
    ['behind another window', {}], ['minimized', { minimized: true, focused: true }], ['hidden', { visible: false }],
  ])('shows one notification when the window is %s; the end of the recording does not take it away', async (_name, change) => {
    Object.assign(state, change);
    stoppedByApp();
    await main.call('recording:setInProgress', false);
    main.window.emit('blur');
    expect(shown).toHaveLength(1);
    expect(shown[0].options).toEqual({ title: 'recordingStoppedAlertTitle|undefined', body: 'recordingStoppedAlertBody|11:33' });
    expect(shown[0].close).not.toHaveBeenCalled();
    shown[0].emit('click');
    expect(main.window.show).toHaveBeenCalledTimes(1);
    expect(main.window.focus).toHaveBeenCalledTimes(1);
    expect(main.window.webContents.send).toHaveBeenCalledWith('system:show-record-page');
    await main.call('recording:setInProgress', true); // a new recording
    expect(shown[0].close).toHaveBeenCalledTimes(1);
  });

  it('shows nothing while the window is focused, and nothing later when it loses the focus', async () => {
    state.focused = true;
    stoppedByApp();
    await main.call('recording:setInProgress', false);
    state.focused = false;
    main.window.emit('blur');
    expect(shown).toHaveLength(0);
  });

  it('names the time limit instead of asking for a new recording', () => {
    stoppedByApp(true);
    expect(shown[0].options.body).toBe('minutesLimitReached|11:33');
  });

  it('a notification that cannot be shown disturbs nobody', () => {
    state.broken = true;
    expect(() => stoppedByApp()).not.toThrow();
    main = { call: async () => { throw new Error('main process'); } };
    expect(() => stoppedByApp()).not.toThrow();
    main = { call: () => { throw new Error('bridge'); } };
    expect(() => stoppedByApp()).not.toThrow();
  });

  it('is wired through the preload and written in all four languages', () => {
    expect(read('src-electron/electron-preload.js')).toContain("showRecordingStopped: (alert) => ipcRenderer.invoke('system:showRecordingStopped', alert)");
    const texts = read('src/boot/i18n.js');
    expect(texts.match(/recordingStoppedAlertTitle: /g)).toHaveLength(4);
    expect(texts.match(/recordingStoppedAlertBody: "[^"]*\{time\}[^"]*"/g)).toHaveLength(4);
  });
});
