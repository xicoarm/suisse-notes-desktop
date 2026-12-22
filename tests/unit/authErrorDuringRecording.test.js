// The minutes poll asks the server every minute, also while a meeting is being
// recorded. When the server ends the session in that hour (password reset on
// another device, account deactivated), handleAuthError signed the person out
// at once: the history list was emptied and the owner removed, so everything
// the stop writes about the recording was refused, and the title and words
// entered for the meeting were gone. Main process signals already wait
// (MainLayout, auth:expired). Real auth, recording, history and settings stores.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';

vi.mock('../../src/utils/platform', async importOriginal => ({
  ...(await importOriginal()), isElectron: () => true, isCapacitor: () => false, isMobile: () => false
}));
vi.mock('../../src/stores/device', () => ({ useDeviceStore: () => ({ onLogout: vi.fn() }) }));

const { useAuthStore } = await import('../../src/stores/auth');
const { useRecordingStore } = await import('../../src/stores/recording');
const { useRecordingsHistoryStore } = await import('../../src/stores/recordings-history');
const { useTranscriptionSettingsStore } = await import('../../src/stores/transcription-settings');

const api = {
  auth: { refreshToken: vi.fn(), clearToken: vi.fn(async () => ({ success: true })), saveToken: vi.fn(async () => ({ success: true })), saveUserInfo: vi.fn(async () => ({ success: true })) },
  history: { update: vi.fn(async () => ({ success: true })) }
};
let auth, recording, history, signedOut;

beforeEach(() => {
  setActivePinia(createPinia());
  vi.clearAllMocks();
  window.electronAPI = api;
  signedOut = vi.fn();
  window.addEventListener('auth:forceLogout', signedOut);
  auth = useAuthStore();
  recording = useRecordingStore();
  history = useRecordingsHistoryStore();
  auth.$patch({ user: { id: 'owner-1' }, token: 'token', isAuthenticated: true });
  history.recordings = [{ id: 'rec', userId: 'owner-1', uploadStatus: 'recording' }];
  recording.recordId = 'rec';
  useTranscriptionSettingsStore().sessionTitle = 'Weekly';
  api.auth.refreshToken.mockResolvedValue({ success: false, status: 401, error: 'Session revoked' });
});
afterEach(() => window.removeEventListener('auth:forceLogout', signedOut));
const settled = () => new Promise(resolve => setTimeout(resolve, 20));

describe('the server ends the session', () => {
  it.each(['recording', 'paused', 'stopping', 'processing'])('while %s: the recording keeps its owner, its entry and its title', async phase => {
    recording.phase = phase;
    expect(await auth.handleAuthError()).toMatchObject({ success: false, shouldLogout: true });
    await settled();
    // What the stop writes: no explicit owner, exactly as RecordPage does it.
    expect(await history.updateRecording('rec', { uploadStatus: 'pending', filePath: 'rec.webm' })).toEqual({ success: true });
    expect(api.history.update).toHaveBeenCalledWith('rec', { uploadStatus: 'pending', filePath: 'rec.webm' }, 'owner-1');
    expect(useTranscriptionSettingsStore().sessionTitle).toBe('Weekly');
    expect(signedOut).not.toHaveBeenCalled();
    expect(api.auth.clearToken).not.toHaveBeenCalled();
  });

  it('the sign-out follows with the upload after the stop', async () => {
    recording.phase = 'recording';
    await auth.handleAuthError();
    recording.phase = 'uploading';
    expect(await auth.handleAuthError()).toMatchObject({ success: false, shouldLogout: true });
    await vi.waitFor(() => expect(signedOut).toHaveBeenCalledTimes(1));
    expect(auth.isAuthenticated).toBe(false);
  });

  it.each(['idle', 'preparing', 'uploading', 'uploaded', 'error'])('while %s: signed out at once, as before', async phase => {
    recording.phase = phase;
    expect(await auth.handleAuthError()).toMatchObject({ success: false, shouldLogout: true });
    await vi.waitFor(() => expect(signedOut).toHaveBeenCalledTimes(1));
    expect(auth.isAuthenticated).toBe(false);
  });
});
