// Captures help-center screenshots (desktop + mobile) from the public read-only demo
// at app.arthavi.com/demo, using the installed Google Chrome over the DevTools protocol.
// No npm dependencies. Run from landing-page/:
//   node scripts/help-screenshots.mjs                 # all shots
//   node scripts/help-screenshots.mjs import-cas sips  # shots whose id starts with "import-cas" or "sips"
//   node scripts/help-screenshots.mjs --dump /holdings /goals   # print page text (for writing articles)
//   LOGIN_BROWSER="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" node scripts/help-screenshots.mjs family
//     (shots with account: 'user' open a visible window where you sign in yourself)
//   HELP_ACCOUNT=test LOGIN_BROWSER=... node scripts/help-screenshots.mjs import-cas   # from the test account, unmasked
// Shots are listed in scripts/help-shots.mjs. Output: public/images/help/<id>-desktop.webp / -mobile.webp
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import path from 'node:path';
import { SHOTS } from './help-shots.mjs';

const APP = process.env.HELP_APP_URL || 'https://app.arthavi.com';
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333;
const OUT = path.resolve('public/images/help');
const DEVICES = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
};

// Runs in the page before every capture: hides the demo owner's real name/email,
// closes pop-ups, and gives `before` snippets small helpers.
const PAGE_HELPERS = `
window.__h = {
  sleep: (ms) => new Promise(r => setTimeout(r, ms)),
  byText(text, sel = 'button, a, [role=tab], [role=button], label, summary, div, span, h2, h3') {
    const all = [...document.querySelectorAll(sel)].filter(e => e.offsetParent !== null);
    const t = (e) => e.textContent.trim();
    // Exact, then prefix, then the smallest element that contains the text.
    return all.find(e => t(e) === text) || all.find(e => t(e).startsWith(text))
      || all.filter(e => t(e).includes(text)).sort((a, b) => t(a).length - t(b).length)[0];
  },
  async click(text, sel) {
    const el = __h.byText(text, sel);
    if (!el) throw new Error('not found: ' + text);
    el.scrollIntoView({ block: 'center' }); el.click(); await __h.sleep(1200);
  },
  async scrollTo(text) {
    const el = __h.byText(text);
    if (!el) throw new Error('not found: ' + text);
    el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -90); await __h.sleep(800);
  },
  mask() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode; let t = n.nodeValue;
      t = t.replace(/[\\w.+-]+@(?!arthavi\\.com)[\\w-]+\\.[\\w.]+/g, 'demo@arthavi.com')
           .replace(/Tejas Chaudhari/gi, 'Demo User').replace(/\\bTejas\\b/gi, 'Demo').replace(/\\bTE\\b/g, 'DE')
           .replace(/\\b(?!ABCDE1234F)[A-Z]{5}\\d{4}[A-Z]\\b/g, 'ABCDE1234F')
           .replace(/\\b(Folio:?\\s*)\\d[\\d\\s\\/]*\\d/gi, '$1 12345678');
      if (/^[0-9A-F]{8}$/.test(t.trim())) t = 'DEMO1234'; // referral code
      // Folio / policy numbers often sit in their own text node next to a "Folio:" label.
      if (/^\\d{6,}(\\s*\\/\\s*\\d+)?$/.test(t.trim())) t = '12345678';
      if (t !== n.nodeValue) n.nodeValue = t;
    }
    document.querySelectorAll('input').forEach(i => { if (/@/.test(i.value) && !/arthavi\\.com/.test(i.value)) i.value = 'demo@arthavi.com'; });
  },
  leaks() {
    const txt = document.body.innerText + ' ' + [...document.querySelectorAll('input')].map(i => i.value).join(' ');
    return /tejas|@gmail\\.com|\\b(?!ABCDE1234F)[A-Z]{5}\\d{4}[A-Z]\\b|\\bFolio:?\\s*(?!12345678)\\d/i.test(txt);
  },
};`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect(port = PORT) {
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = targets.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome did not start');
}

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    }
  };
  const send = (method, params = {}) =>
    new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  return new Promise((r) => (ws.onopen = () => r({ send, close: () => ws.close() })));
}

async function evaluate(c, expression) {
  const r = await c.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

async function settle(c) {
  // Wait for load, then for loading skeletons/spinners to go away (max ~12 s).
  for (let i = 0; i < 30; i++) {
    // Skeleton blocks are several .animate-pulse elements; a lone pulsing dot (nav badge) is not loading.
    const busy = await evaluate(c, `document.readyState !== 'complete' || !!document.querySelector('main .animate-spin') || document.querySelectorAll('main .animate-pulse').length > 2`).catch(() => true);
    if (!busy && i > 4) break;
    await sleep(300);
  }
  await sleep(700);
}

async function open(c, device, urlPath) {
  await c.send('Emulation.setDeviceMetricsOverride', DEVICES[device]);
  await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await c.send('Page.navigate', { url: APP + urlPath });
  await settle(c);
  await evaluate(c, PAGE_HELPERS);
  // Close first-run pop-ups (tour, what's new, rate prompt) if any are open.
  await evaluate(c, `document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}))`);
}

// Real names from the signed-in account, read in the page from the same /users/me and /profiles/
// calls the app makes (the token never leaves the page). Each name becomes its relation label.
const READ_NAMES = `(async () => {
  const urls = performance.getEntriesByType('resource').map(e => e.name);
  const api = (urls.find(u => /\/profiles\/?(\?|$)/.test(u)) || urls.find(u => /\/users\/me/.test(u)) || '').split(/\/(profiles|users)\b/)[0];
  if (!api) throw new Error('could not find the API address');
  const h = { Authorization: 'Bearer ' + localStorage.getItem('access_token') };
  const me = await (await fetch(api + '/users/me', { headers: h })).json();
  const profiles = await (await fetch(api + '/profiles/', { headers: h })).json();
  const pairs = [];
  const add = (name, label) => { if (name && name.trim().length > 1) pairs.push([name.trim(), label]); };
  add(me.full_name, 'Demo User');
  if (me.full_name) add(me.full_name.trim().split(/\\s+/)[0], 'Demo');
  const seen = {};
  for (const p of profiles) {
    const rel = (p.relation || 'Member').toString();
    const base = rel.charAt(0).toUpperCase() + rel.slice(1).toLowerCase();
    seen[base] = (seen[base] || 0) + 1;
    const label = seen[base] > 1 ? base + ' ' + seen[base] : base;
    add(p.name, label);
    if (p.name) add(p.name.trim().split(/\\s+/)[0], label);
  }
  return pairs.sort((a, b) => b[0].length - a[0].length);
})()`;

const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function startChrome(port, headless, profileDir, binary = CHROME) {
  const chrome = spawn(binary, [
    ...(headless ? ['--headless=new', '--hide-scrollbars'] : ['--window-size=1500,1000']),
    `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`,
    '--no-first-run', '--no-default-browser-check', 'about:blank',
  ], { stdio: 'ignore' });
  const c = await cdp(await connect(port));
  await c.send('Page.enable');
  return { c, chrome };
}

async function capture(c, list, names = [], mask = true) {
  // Name masking runs before the generic mask; a leftover real name means the image is not saved.
  const maskNames = names.length
    ? `(() => { const pairs = ${JSON.stringify(names.map(([n, l]) => [escRe(n), l]))};
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const n = w.currentNode; let t = n.nodeValue;
          for (const [re, l] of pairs) t = t.replace(new RegExp('\\\\b' + re + '\\\\b', 'gi'), l);
          if (t !== n.nodeValue) n.nodeValue = t; } })()`
    : '0';
  const nameLeak = names.length
    ? `(() => { const t = document.body.innerText; return ${JSON.stringify(names.map(([n]) => n))}.some(n => new RegExp('\\\\b' + n.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&') + '\\\\b', 'i').test(t)); })()`
    : 'false';
  let failed = 0;
  for (const shot of list) {
    for (const device of shot.devices || ['desktop', 'mobile']) {
      try {
        await open(c, device, shot.path);
        if (shot.before) await evaluate(c, `(async () => { ${shot.before} })()`);
        await settle(c);
        if (mask) {
          await evaluate(c, maskNames);
          await evaluate(c, '__h.mask()');
          if (await evaluate(c, '__h.leaks()') || await evaluate(c, nameLeak)) throw new Error('personal data still visible, not saved');
        }
        const { data } = await c.send('Page.captureScreenshot', { format: 'webp', quality: 82 });
        writeFileSync(path.join(OUT, `${shot.id}-${device}.webp`), Buffer.from(data, 'base64'));
        console.log(`ok   ${shot.id}-${device}`);
      } catch (e) {
        failed++;
        console.log(`FAIL ${shot.id}-${device}: ${e.message}`);
      }
    }
  }
  return failed;
}

async function main() {
  const args = process.argv.slice(2);
  const dump = args[0] === '--dump';
  const selected = SHOTS.filter((s) => dump || !args.length || args.some((a) => s.id.startsWith(a)));
  // HELP_ACCOUNT=test: every shot comes from Arthavi's own test account (arthaviapp@gmail.com) in a
  // signed-in window, unmasked. Default: the public demo, masked, plus `account: 'user'` shots.
  const testAccount = process.env.HELP_ACCOUNT === 'test';
  const demoShots = testAccount ? [] : selected.filter((s) => s.account !== 'user');
  const userShots = testAccount ? selected : selected.filter((s) => s.account === 'user');
  mkdirSync(OUT, { recursive: true });
  let failed = 0;

  if (dump || demoShots.length) {
    const { c, chrome } = await startChrome(PORT, true, mkdtempSync(path.join(tmpdir(), 'help-shots-')));
    try {
      // Demo login: /demo stores a token and redirects to "/".
      await c.send('Page.navigate', { url: APP + '/demo' });
      for (let i = 0; i < 60; i++) {
        await sleep(500);
        const ok = await evaluate(c, `!!localStorage.getItem('access_token') && location.pathname === '/'`).catch(() => false);
        if (ok) break;
        if (i === 59) throw new Error('demo login failed');
      }
      // Pop-ups the demo shows once; mark them seen so they don't cover screenshots.
      await evaluate(c, `['arthavi_tour_completed','whats_new_seen','onboarding_dismissed','play_rate_prompt_dismissed'].forEach(k => localStorage.setItem(k, 'true'))`);
      if (dump) {
        for (const p of args.slice(1)) {
          await open(c, 'desktop', p);
          await evaluate(c, '__h.mask()');
          console.log(`\n===== ${p} =====\n${await evaluate(c, `(document.querySelector('main') || document.body).innerText`)}`);
        }
        return;
      }
      failed += await capture(c, demoShots);
    } finally { c.close(); chrome.kill(); }
  }

  if (userShots.length) {
    // Shots that need several family profiles: a visible Chrome window where the owner signs in
    // themself (this script never handles a password). The sign-in is kept in a folder outside the repo.
    // LOGIN_BROWSER: any Chromium browser for the sign-in window, e.g. Brave.
    const loginBrowser = process.env.LOGIN_BROWSER || CHROME;
    const loginDir = path.join(homedir(), '.cache', 'arthavi-help-login-' + path.basename(loginBrowser).replace(/\W+/g, '-').toLowerCase());
    mkdirSync(loginDir, { recursive: true });
    const { c, chrome } = await startChrome(PORT + 1, false, loginDir, loginBrowser);
    try {
      await c.send('Page.navigate', { url: APP + '/' });
      await sleep(3000);
      if (!(await evaluate(c, `!!localStorage.getItem('access_token')`).catch(() => false))) {
        console.log('Sign in to Arthavi in the Chrome window that just opened (waiting up to 10 minutes)...');
        await c.send('Page.navigate', { url: APP + '/login' });
        for (let i = 0; ; i++) {
          await sleep(2000);
          if (await evaluate(c, `!!localStorage.getItem('access_token') && !/login|auth/.test(location.pathname)`).catch(() => false)) break;
          if (i > 300) throw new Error('nobody signed in');
        }
      }
      await sleep(3000); // let Home load so the profile and user requests appear
      await evaluate(c, `['arthavi_tour_completed','whats_new_seen','onboarding_dismissed','play_rate_prompt_dismissed'].forEach(k => localStorage.setItem(k, 'true'))`);
      if (testAccount) failed += await capture(c, userShots, [], false);
      else failed += await capture(c, userShots, await evaluate(c, READ_NAMES));
    } finally { c.close(); chrome.kill(); }
  }
  if (failed) process.exitCode = 1;
}

main().catch((e) => { console.error(e); process.exit(1); });
