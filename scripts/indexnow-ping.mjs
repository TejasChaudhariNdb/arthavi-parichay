#!/usr/bin/env node
// Submits only the pages changed by the pushed commits to IndexNow (Bing, Yandex).
// Runs after GitHub Pages deploy so crawlers fetch the new version. Scheduled
// rebuilds and local builds submit nothing: Bing flags full-site batches.
import fs from 'fs';

const KEY = 'c4a9f987e9124a98a3b8d1b28e67a14e';
const HOST = 'arthavi.com';

// src/pages/blog/foo.astro -> /blog/foo/ ; src/pages/index.astro -> /
// src/content/help/foo.md -> /help/foo/ (Help Center articles are Markdown, not pages)
export function pageUrl(file) {
  const help = file.match(/^src\/content\/help\/([a-z0-9-]+)\.md$/);
  if (help) return `https://${HOST}/help/${help[1]}/`;
  const m = file.match(/^src\/pages\/(.+)\.astro$/);
  if (!m || m[1].includes('[') || m[1] === '404') return null;
  const p = m[1].replace(/(^|\/)index$/, '');
  return `https://${HOST}/${p ? p + '/' : ''}`;
}

function changedFiles() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (process.env.GITHUB_EVENT_NAME !== 'push' || !eventPath) return [];
  const event = JSON.parse(fs.readFileSync(eventPath, 'utf8'));
  return (event.commits || []).flatMap(c => [...(c.added || []), ...(c.modified || [])]);
}

async function main() {
  const urls = [...new Set(changedFiles().map(pageUrl).filter(Boolean))];
  if (urls.length === 0) {
    console.log('[IndexNow] No changed pages to submit.');
    return;
  }
  console.log(`[IndexNow] Submitting ${urls.length} changed URL(s):\n  ${urls.join('\n  ')}`);
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
      signal: AbortSignal.timeout(10000),
    });
    console.log(`[IndexNow] HTTP ${res.status}`);
  } catch (err) {
    console.warn(`[IndexNow] Skipped: ${err.message}`);
  }
}

if (process.argv[2] === '--self-test') {
  const cases = [
    ['src/pages/index.astro', 'https://arthavi.com/'],
    ['src/pages/blog/index.astro', 'https://arthavi.com/blog/'],
    ['src/pages/pricing.astro', 'https://arthavi.com/pricing/'],
    ['src/pages/stocks/[...slug].astro', null],
    ['src/pages/404.astro', null],
    ['src/components/Footer.astro', null],
    ['src/content/help/track-nps.md', 'https://arthavi.com/help/track-nps/'],
  ];
  for (const [f, want] of cases) console.assert(pageUrl(f) === want, `${f} -> ${pageUrl(f)}`);
  console.log('self-test done');
} else {
  main();
}
