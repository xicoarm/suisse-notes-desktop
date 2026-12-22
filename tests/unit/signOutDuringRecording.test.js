// "Sign out" exists twice: in Settings and in the header menu. Signing out
// under a running recording or upload empties the history and removes the owner
// the stop still needs. Settings refused it, the header menu did not. The real
// handlers of both files run here.
import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';

function signOut(file, isBlocking) {
  const source = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const start = source.indexOf('const handleLogout = async () => {');
  const deps = { recordingStore: { isBlocking }, $q: { notify: vi.fn() }, t: key => key, authStore: { logout: vi.fn(async () => {}) }, router: { push: vi.fn() } };
  const handler = new Function(...Object.keys(deps), `${source.slice(start, source.indexOf('\n};', start) + 3)}\nreturn handleLogout;`)(...Object.values(deps));
  return { handler, ...deps };
}

describe.each(['src/layouts/MainLayout.vue', 'src/pages/SettingsPage.vue'])('sign out in %s', file => {
  it('is refused with the reason while a recording or upload runs', async () => {
    const s = signOut(file, true);
    await s.handler();
    expect(s.authStore.logout).not.toHaveBeenCalled();
    expect(s.router.push).not.toHaveBeenCalled();
    expect(s.$q.notify).toHaveBeenCalledWith(expect.objectContaining({ type: 'warning', message: 'logoutBlockedWhileRecording' }));
  });

  it('works as before without a recording', async () => {
    const s = signOut(file, false);
    await s.handler();
    expect(s.authStore.logout).toHaveBeenCalledTimes(1);
    expect(s.router.push).toHaveBeenCalledWith('/login');
    expect(s.$q.notify).not.toHaveBeenCalled();
  });
});
