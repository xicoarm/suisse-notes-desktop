import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';

const { FROM, TO } = process.env;
const WIN = process.platform === 'win32';
const OUT = resolve('out'); mkdirSync(OUT, { recursive: true });
const DL = resolve('dl'); mkdirSync(DL, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
const ps = script => run('powershell', ['-NoProfile', '-NonInteractive', '-Command', script]).trim();
const say = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const until = async (what, ms, fn) => {
  const end = Date.now() + ms;
  for (;;) {
    const v = await fn();
    if (v) return v;
    if (Date.now() > end) throw new Error(`Timed out: ${what}`);
    await sleep(2000);
  }
};

const LOGS = WIN
  ? [join(process.env.APPDATA, 'Suisse Notes', 'logs', 'main.log'), join(process.env.APPDATA, 'Suisse Meets', 'logs', 'main.log')]
  : [join(homedir(), 'Library/Logs/Suisse Notes/main.log'), join(homedir(), 'Library/Logs/Suisse Meets/main.log')];
const log = () => LOGS.filter(existsSync).map(f => readFileSync(f, 'utf8')).join('\n');

const MACAPP = '/Applications/Suisse Meets.app';
function winExe() {
  const base = join(process.env.LOCALAPPDATA, 'Programs');
  for (const d of existsSync(base) ? readdirSync(base) : []) {
    const exe = join(base, d, 'Suisse Meets.exe');
    if (existsSync(exe)) return exe;
  }
  return null;
}
function version() {
  try {
    if (!WIN) return run('defaults', ['read', `${MACAPP}/Contents/Info`, 'CFBundleShortVersionString']).trim();
    const exe = winExe();
    return exe ? ps(`(Get-Item '${exe}').VersionInfo.ProductVersion`).trim() : '';
  } catch { return ''; }
}
const running = () => {
  try {
    return WIN ? ps("(Get-Process 'Suisse Meets' -ErrorAction SilentlyContinue | Measure-Object).Count") !== '0'
      : run('pgrep', ['-f', `${MACAPP}/Contents/MacOS/`]).trim() !== '';
  } catch { return false; }
};
function start() {
  const bin = WIN ? winExe() : `${MACAPP}/Contents/MacOS/Suisse Meets`;
  spawn(bin, ['--remote-debugging-port=9222'], { detached: true, stdio: 'ignore' }).unref();
}
function shot(name) {
  const f = join(OUT, `${name}.png`);
  try {
    if (WIN) ps(`Add-Type -AssemblyName System.Windows.Forms,System.Drawing; $b=[System.Windows.Forms.SystemInformation]::VirtualScreen; $i=New-Object System.Drawing.Bitmap $b.Width,$b.Height; $g=[System.Drawing.Graphics]::FromImage($i); $g.CopyFromScreen($b.Location,[System.Drawing.Point]::Empty,$b.Size); $i.Save('${f}')`);
    else run('screencapture', ['-x', f]);
  } catch (e) { say('no screenshot:', e.message.split('\n')[0]); }
}
async function page(expression) {
  const list = await (await fetch('http://127.0.0.1:9222/json')).json();
  const t = list.find(x => x.type === 'page' && !x.url.startsWith('devtools'));
  if (!t) return null;
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  const answer = new Promise(ok => { ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id === 1) ok(d.result); }; });
  ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  const r = await Promise.race([answer, sleep(8000)]);
  ws.close();
  return r?.result?.value ?? null;
}
const ui = async () => { try { return await page('document.body.innerText.trim()'); } catch { return null; } };

async function main() {
  // 1. previous release on a clean machine
  const file = WIN ? `Suisse.Meets.Setup.${FROM}.exe` : `Suisse.Meets-${FROM}${process.arch === 'arm64' ? '-arm64' : ''}.dmg`;
  run('gh', ['release', 'download', `v${FROM}`, '--repo', 'xicoarm/suisse-notes-desktop', '--pattern', file, '--dir', DL]);
  if (WIN) {
    run(join(DL, file), ['/S']);
    await until('install of the previous release', 180000, () => version().startsWith(FROM));
  } else {
    run('hdiutil', ['attach', '-nobrowse', '-mountpoint', '/tmp/sm', join(DL, file)]);
    run('ditto', ['/tmp/sm/Suisse Meets.app', MACAPP]);
    run('hdiutil', ['detach', '/tmp/sm']);
  }
  say('installed', version());

  // 2. the old app finds and downloads the new release by itself
  start();
  say('old app shows:', JSON.stringify((await until('old app window', 90000, ui)).slice(0, 160)));
  await until('update download', 600000, () => /Update downloaded: /.test(log()));
  say(log().match(/Update downloaded: .*/)[0]);
  await sleep(45000);
  shot('1-old-with-update');

  // 3. closing the app installs it
  if (WIN) ps("Get-Process 'Suisse Meets' | Where-Object MainWindowHandle -ne 0 | ForEach-Object { $_.CloseMainWindow() }");
  else run('osascript', ['-e', 'tell application "System Events" to set p to unix id of (first process whose name contains "Suisse Meets")', '-e', 'do shell script "kill -TERM " & p']);
  await until('old app to close', 90000, () => !running());
  say('old app closed');
  await until('installation of the new release', 240000, () => version().startsWith(TO));
  say('installed after closing:', version());
  await sleep(15000);

  // 4. signature of what is now installed
  if (WIN) say('signature:', ps(`$s=Get-AuthenticodeSignature '${winExe()}'; "$($s.Status) | $($s.SignerCertificate.Subject)"`));
  else {
    run('codesign', ['--verify', '--deep', '--strict', MACAPP]);
    try { const r = execFileSync('sh', ['-c', `spctl --assess --type execute -vv "${MACAPP}" 2>&1`], { encoding: 'utf8' }); say('gatekeeper:', r.trim().replace(/\n/g, ' | ')); }
    catch (e) { say('gatekeeper REFUSED:', (e.stdout || '').trim()); process.exitCode = 1; }
  }

  // 5. the new version starts, shows its first screen and keeps running
  const before = log().length;
  if (!running()) start();
  const text = await until('new app window', 90000, ui);
  say('new app shows:', JSON.stringify(text.slice(0, 300)));
  await sleep(60000);
  if (!running() || !(await ui())) throw new Error('The new version did not keep running');
  shot('2-new');
  const fresh = log().slice(before);
  say('log says:', (fresh.match(/Update not available.*/) || ['no update answer yet'])[0]);
  const errors = fresh.split('\n').filter(l => /\[error\]/i.test(l));
  say('error lines in the new version:', errors.length); errors.slice(0, 15).forEach(l => console.log('  ', l.slice(0, 240)));
  say('RESULT OK', FROM, '->', version());
}
main().catch(e => { say('FAILED', e.message); shot('failed'); console.log(log().split('\n').slice(-60).join('\n')); process.exitCode = 1; })
  .finally(() => { LOGS.filter(existsSync).forEach((f, i) => copyFileSync(f, join(OUT, `main-${i}.log`))); writeFileSync(join(OUT, 'version.txt'), version()); setTimeout(() => process.exit(), 500); });
