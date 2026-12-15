// In-page masking for help screenshots taken from a real signed-in account (Claude in Chrome / Brave).
// Paste into the page once: sessionStorage.__maskSrc = <this file's text>; eval(sessionStorage.__maskSrc)
// After each page load: eval(sessionStorage.__maskSrc); await __maskSetup(); await __settle(); <shot.before>; __mask()
// __mask() returns { leaks, gmail, pan, phone } — every value must be 0/false before a screenshot is kept.
// Real names become sample names by relation; unknown relations ("Test" etc.) get an unused sample relation.
window.__h = {
  sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  byText(text, sel = 'button, a, [role=tab], [role=button], label, summary, div, span, h2, h3') {
    const all = [...document.querySelectorAll(sel)].filter((e) => e.offsetParent !== null);
    const t = (e) => e.textContent.trim();
    return all.find((e) => t(e) === text) || all.find((e) => t(e).startsWith(text))
      || all.filter((e) => t(e).includes(text)).sort((a, b) => t(a).length - t(b).length)[0];
  },
  async click(text, sel) { const el = __h.byText(text, sel); if (!el) throw new Error('not found: ' + text); el.scrollIntoView({ block: 'center' }); el.click(); await __h.sleep(1200); },
  async scrollTo(text) { const el = __h.byText(text); if (!el) throw new Error('not found: ' + text); el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -90); await __h.sleep(800); },
};
window.__settle = async () => {
  for (let i = 0; i < 40; i++) {
    const busy = document.readyState !== 'complete' || !!document.querySelector('main .animate-spin') || document.querySelectorAll('main .animate-pulse').length > 2;
    if (!busy && i > 4) break;
    await __h.sleep(300);
  }
  await __h.sleep(600);
};
window.__maskSetup = async () => {
  const urls = performance.getEntriesByType('resource').map((e) => e.name);
  const api = (urls.find((u) => /\/profiles\/?(\?|$)/.test(u)) || urls.find((u) => /\/users\/me/.test(u)) || '').split(/\/(profiles|users)\b/)[0];
  const h = { Authorization: 'Bearer ' + localStorage.getItem('access_token') };
  const me = await (await fetch(api + '/users/me', { headers: h })).json();
  const profiles = await (await fetch(api + '/profiles/', { headers: h })).json();
  const SAMPLE = { SELF: 'Rahul', SPOUSE: 'Priya', MOTHER: 'Sunita', FATHER: 'Ramesh', CHILD: 'Aarav', SIBLING: 'Neha' };
  const ALIAS = { WIFE: 'SPOUSE', HUSBAND: 'SPOUSE', SON: 'CHILD', DAUGHTER: 'CHILD', BROTHER: 'SIBLING', SISTER: 'SIBLING' };
  const used = new Set(profiles.map((p) => ALIAS[String(p.relation).toUpperCase()] || String(p.relation).toUpperCase()).filter((r) => SAMPLE[r]));
  const pool = ['SPOUSE', 'CHILD', 'SIBLING', 'MOTHER', 'FATHER'].filter((r) => !used.has(r));
  const pairs = [];
  const add = (from, to) => { from = String(from || '').trim(); if (from.length > 1 && from.toLowerCase() !== to.toLowerCase()) pairs.push([from, to]); };
  window.__byRel = {};
  for (const p of profiles) {
    const raw = String(p.relation || '').toUpperCase();
    const rel = ALIAS[raw] || (SAMPLE[raw] ? raw : pool.shift() || 'SIBLING');
    window.__byRel[rel] = SAMPLE[rel];
    add(p.relation, rel);
    if (String(p.name).toLowerCase() !== String(p.relation).toLowerCase()) {
      add(p.name, SAMPLE[rel]);
      add(String(p.name).split(/\s+/)[0], SAMPLE[rel]);
    }
  }
  if (me.full_name) { add(me.full_name, 'Rahul Sharma'); add(me.full_name.split(/\s+/)[0], 'Rahul'); }
  window.__pairs = pairs.sort((a, b) => b[0].length - a[0].length);
  return Object.keys(window.__byRel);
};
window.__mask = () => {
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode; let t = n.nodeValue;
    for (const [from, to] of window.__pairs) t = t.replace(new RegExp('(^|[^A-Za-z])' + esc(from) + '(?![A-Za-z])', 'gi'), (m, p) => p + (/^[A-Z\s]+$/.test(n.nodeValue.trim()) ? to.toUpperCase() : to));
    t = t.replace(/[\w.+-]+@(?!arthavi\.com)[\w-]+\.[\w.]+/g, 'rahul@example.com')
      .replace(/\b(?!ABCDE1234F)[A-Z]{5}\d{4}[A-Z]\b/g, 'ABCDE1234F')
      .replace(/\b(?!9876543210)[6-9]\d{9}\b/g, '9876543210')
      .replace(/\b(Folio:?\s*)\d[\d\s/]*\d/gi, '$1 12345678');
    if (/^\d{6,}(\s*\/\s*\d+)?$/.test(t.trim())) t = '12345678'; // folio / policy numbers in their own node
    if (t !== n.nodeValue) n.nodeValue = t;
  }
  document.querySelectorAll('input').forEach((i) => { if (/@/.test(i.value) && !/arthavi\.com/.test(i.value)) i.value = 'rahul@example.com'; });
  // A profile named after its relation: the large text is the name, tiny text is the badge.
  document.querySelectorAll('span, div, p, h3, h4').forEach((e) => {
    if (e.childElementCount) return;
    const k = e.textContent.trim().toUpperCase();
    if (!window.__byRel[k] || k === 'SELF' || parseFloat(getComputedStyle(e).fontSize) < 12.5) return;
    e.textContent = window.__byRel[k];
    let row = e.parentElement;
    for (let i = 0; i < 5 && row; i++, row = row.parentElement) {
      const av = [...row.querySelectorAll('div, span')].find((a) => !a.childElementCount && /^[A-Z]$/.test(a.textContent.trim()));
      if (av) { av.textContent = window.__byRel[k][0]; break; }
    }
  });
  const txt = document.body.innerText + ' ' + [...document.querySelectorAll('input')].map((i) => i.value).join(' ');
  return {
    leaks: window.__pairs.filter(([f]) => new RegExp('(^|[^A-Za-z])' + esc(f) + '(?![A-Za-z])', 'i').test(txt)).length,
    gmail: /@gmail/i.test(txt), pan: /\b(?!ABCDE1234F)[A-Z]{5}\d{4}[A-Z]\b/.test(txt),
    phone: /\b(?!9876543210)[6-9]\d{9}\b/.test(txt), folio: /\bFolio:?\s*(?!12345678)\d/i.test(txt),
  };
};
