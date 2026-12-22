// ELECTRON-87: Settings called authStore.deleteAccount(), which did not exist.
// Deleting is irreversible: only the server's explicit confirmation counts, no
// error may sign anybody out, and the server's demand for a second proof has to
// reach the person. No request leaves this test: axios is a fake.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { createPinia, setActivePinia } from 'pinia';
import { i18n, SUPPORTED_LOCALES } from '../../src/boot/i18n';

vi.mock('../../src/utils/platform', async importOriginal => ({
  ...(await importOriginal()), isElectron: () => true, isCapacitor: () => false, isMobile: () => false
}));
const { useAuthStore } = await import('../../src/stores/auth');
const require = createRequire(import.meta.url);
const { deleteAccount } = require('../../src-electron/account-deletion');
const { tokenUserId } = require('../../src-electron/upload-safety');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const MAIN = read('src-electron/electron-main.js'), PAGE = read('src/pages/SettingsPage.vue');

const token = (userId, n = 0) => `h.${Buffer.from(JSON.stringify({ userId, n })).toString('base64url')}.s`;
const refuse = (status, data) => Object.assign(new Error('refused'), { response: { status, data } });
const ok = status => ({ status: 200, data: { success: true, status } });

function main({ answers, refreshed = null, password = '', shownUserId = 'owner-1' }) {
  let current = token('owner-1');
  const axios = { delete: vi.fn(async () => { const a = answers.shift(); if (a instanceof Error) throw a; return a; }) };
  const log = { info: vi.fn() };
  const refreshToken = vi.fn(async () => { if (refreshed) current = refreshed; return { success: !!refreshed }; });
  return { axios, log, refreshToken, run: () => deleteAccount({ axios, apiBaseUrl: 'http://test.invalid', getToken: async () => current, refreshToken, ownerOf: tokenUserId, shownUserId, password, log }) };
}

describe('the request in the main process', () => {
  it.each(['DONE', 'SWEEPING', 'RETRYING'])('%s from the server is a deletion', async status => {
    const m = main({ answers: [ok(status)], password: 'secret' });
    expect(await m.run()).toEqual({ success: true });
    expect(m.axios.delete).toHaveBeenCalledWith('http://test.invalid/api/user/delete-account', expect.objectContaining({ data: { password: 'secret' }, headers: { Authorization: `Bearer ${token('owner-1')}` } }));
  });

  it('sends no password field when none was typed', async () => {
    const m = main({ answers: [ok('DONE')] });
    await m.run();
    expect(m.axios.delete.mock.calls[0][1].data).toEqual({});
  });

  it.each([
    ['200 without a confirmation', { status: 200, data: {} }, 'failed'],
    ['200 with an unknown state', ok('QUEUED'), 'failed'],
    ['200 with success false', { status: 200, data: { success: false, status: 'DONE' } }, 'failed'],
    ['wrong password', refuse(403, { code: 'INVALID_PASSWORD' }), 'wrong_password'],
    ['second proof wanted', refuse(403, { code: 'REAUTH_REQUIRED' }), 'reauth'],
    ['any other 403', refuse(403, { error: 'Account is disabled' }), 'failed'],
    ['too many attempts', refuse(429, { code: 'RATE_LIMITED' }), 'too_many'],
    ['conflict', refuse(409, {}), 'failed'],
    ['server error', refuse(500, {}), 'failed'],
    ['no network', Object.assign(new Error('x'), { code: 'ENOTFOUND' }), 'no_answer'],
    ['no answer in time', Object.assign(new Error('x'), { code: 'ECONNABORTED' }), 'no_answer'],
  ])('%s is no deletion and is not repeated', async (_name, answer, reason) => {
    const m = main({ answers: [answer], password: 'secret' });
    expect(await m.run()).toEqual({ success: false, reason });
    expect(m.axios.delete).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(m.log.info.mock.calls)).not.toContain('secret');
  });

  it('the answer that got lost: the next attempt learns that the account is gone', async () => {
    expect(await main({ answers: [refuse(403, { error: 'Account has been deleted' })] }).run()).toEqual({ success: true });
  });

  it('a session of another account than the one shown deletes nothing', async () => {
    const m = main({ answers: [ok('DONE')], shownUserId: 'owner-2' });
    expect(await m.run()).toEqual({ success: false, reason: 'reauth' });
    expect(m.axios.delete).not.toHaveBeenCalled();
  });

  it('401 renews the token once, for the same account only', async () => {
    let m = main({ answers: [refuse(401, {}), ok('DONE')], refreshed: token('owner-1', 1) });
    expect(await m.run()).toEqual({ success: true });
    expect(m.axios.delete.mock.calls[1][1].headers.Authorization).toBe(`Bearer ${token('owner-1', 1)}`);
    m = main({ answers: [refuse(401, {}), refuse(401, {})], refreshed: token('owner-1', 1) });
    expect(await m.run()).toEqual({ success: false, reason: 'reauth' });
    expect(m.axios.delete).toHaveBeenCalledTimes(2);
    m = main({ answers: [refuse(401, {}), ok('DONE')], refreshed: token('owner-2') });
    expect(await m.run()).toEqual({ success: false, reason: 'reauth' });
    expect(m.axios.delete).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['recording', { isRecordingInProgress: true }], ['saving', { isProcessingRecording: true }],
    ['unsaved audio', { unsavedRecordingId: 'rec' }], ['uploading', { inFlightUploads: new Set(['rec']) }], ['idle', {}],
  ])('the handler while %s', async (name, state) => {
    const start = MAIN.indexOf("ipcMain.handle('auth:deleteAccount'");
    const source = MAIN.slice(start, MAIN.indexOf('\n});\n', start) + 5);
    let handler;
    const deps = { ipcMain: { handle: (_c, fn) => { handler = fn; } }, isRecordingInProgress: false, isProcessingRecording: false, unsavedRecordingId: null, inFlightUploads: new Set(),
      accountDeletion: { deleteAccount: vi.fn(async () => ({ success: true })) }, axios: {}, API_BASE_URL: '', getAuthToken: 0, refreshMainAuthToken: 0, tokenUserId, configStore: { get: () => ({ id: 'owner-1' }) }, log: {}, ...state };
    new Function(...Object.keys(deps), source)(...Object.values(deps));
    expect(await handler({}, 'secret')).toEqual(name === 'idle' ? { success: true } : { success: false, reason: 'busy' });
    expect(deps.accountDeletion.deleteAccount.mock.calls.map(([a]) => a.shownUserId)).toEqual(name === 'idle' ? ['owner-1'] : []);
  });
});

describe('the store', () => {
  let store, ipc;
  beforeEach(() => {
    setActivePinia(createPinia());
    ipc = vi.fn();
    window.electronAPI = { auth: { deleteAccount: ipc } };
    store = useAuthStore();
    store.logout = vi.fn(async () => {});
  });
  it('signs out after the confirmation', async () => {
    ipc.mockResolvedValue({ success: true });
    expect(await store.deleteAccount('secret')).toEqual({ success: true });
    expect(ipc).toHaveBeenCalledWith('secret');
    expect(store.logout).toHaveBeenCalledTimes(1);
  });
  it.each([[{ success: false, reason: 'no_answer' }, 'no_answer'], [{ success: 'yes' }, 'failed'], [undefined, 'failed']])('%j keeps the person signed in', async (answer, reason) => {
    ipc.mockResolvedValue(answer);
    expect(await store.deleteAccount()).toEqual({ success: false, reason });
    expect(store.logout).not.toHaveBeenCalled();
  });
});

describe('the Settings page', () => {
  function page({ result, blocking = false, typed = 'DELETE', recordings = [] }) {
    const cut = (from, to) => PAGE.slice(PAGE.indexOf(from), PAGE.indexOf(to, PAGE.indexOf(from)));
    const deps = { ref: value => ({ value }), computed: fn => ({ get value() { return fn(); } }), t: key => key, $q: { notify: vi.fn() }, router: { push: vi.fn() },
      historyStore: { recordings }, recordingStore: { isBlocking: blocking }, authStore: { deleteAccount: vi.fn(async () => result) } };
    const api = new Function(...Object.keys(deps), `${cut('const showDeleteAccountConfirmation', 'const recordingsCount')}
      ${cut('const handleDeleteAccount', '// ========== Device Methods')}
      return { handleDeleteAccount, notUploadedCount, deleteAccountConfirmText, deleteAccountPassword };`)(...Object.values(deps));
    api.deleteAccountConfirmText.value = typed;
    api.deleteAccountPassword.value = 'secret';
    return { ...api, deps, message: () => deps.$q.notify.mock.calls[0][0].message };
  }

  it('hands the password over, forgets it and goes to the sign-in', async () => {
    const p = page({ result: { success: true } });
    await p.handleDeleteAccount();
    expect(p.deps.authStore.deleteAccount).toHaveBeenCalledWith('secret');
    expect(p.deleteAccountPassword.value).toBe('');
    expect(p.message()).toBe('deleteAccountSuccess');
    expect(p.deps.router.push).toHaveBeenCalledWith('/login');
  });

  it.each([['wrong_password', 'deleteAccountWrongPassword'], ['reauth', 'deleteAccountReauth'], ['too_many', 'authTooManyAttempts'],
    ['no_answer', 'deleteAccountNoAnswer'], ['busy', 'logoutBlockedWhileRecording'], ['failed', 'deleteAccountError']])('%s is explained in every language', async (reason, key) => {
    const p = page({ result: { success: false, reason } });
    await p.handleDeleteAccount();
    expect(p.message()).toBe(key);
    expect(p.deleteAccountPassword.value).toBe('');
    expect(p.deps.router.push).not.toHaveBeenCalled();
    const texts = SUPPORTED_LOCALES.map(l => i18n.global.getLocaleMessage(l.value || l.code || l)[key]);
    expect(texts.every(text => typeof text === 'string' && text)).toBe(true);
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('asks nothing without the typed word or during a recording', async () => {
    for (const options of [{ typed: 'delete' }, { blocking: true }]) {
      const p = page({ result: { success: true }, ...options });
      await p.handleDeleteAccount();
      expect(p.deps.authStore.deleteAccount).not.toHaveBeenCalled();
    }
  });

  it('names the recordings whose audio only this computer has', () => {
    const p = page({ recordings: [
      { filePath: 'a', uploadStatus: 'failed' }, { filePath: 'b', uploadStatus: 'pending' }, { filePath: 'c', uploadStatus: 'cancelled' },
      { filePath: 'd', uploadStatus: 'uploaded' }, { filePath: 'e', uploadStatus: 'failed', audioFileId: 'x' }, { uploadStatus: 'failed' }, { _serverOnly: true, filePath: 'f', uploadStatus: 'failed' },
    ] });
    expect(p.notUploadedCount.value).toBe(3);
  });
});
