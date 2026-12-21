// Exports the feature guide HTML to PDF with the installed Google Chrome (headless print).
// No npm dependencies. Run from landing-page/:
//   node scripts/export-feature-guide.mjs            # guide/arthavi-feature-guide.html -> public/arthavi-feature-guide.pdf
//   node scripts/export-feature-guide.mjs --private  # also the private WhatsApp + Business guides -> ~/Desktop
// The private HTML (B2B pricing, WhatsApp number) lives outside this public repo, in
// ../feature-guide-private/ (override with GUIDE_PRIVATE_DIR). Never copy it in here.
// {{UPDATED}} in the HTML is filled with the current month, e.g. "December 2026".
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import path from 'node:path';

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PRIVATE_DIR = process.env.GUIDE_PRIVATE_DIR || path.resolve('../feature-guide-private');
const UPDATED = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

const jobs = [['guide/arthavi-feature-guide.html', 'public/arthavi-feature-guide.pdf']];
if (process.argv.includes('--private')) {
  const desk = path.join(homedir(), 'Desktop');
  jobs.push(
    [path.join(PRIVATE_DIR, 'arthavi_b2c.html'), path.join(desk, 'Arthavi_Feature_Guide.pdf')],
    [path.join(PRIVATE_DIR, 'arthavi_b2b.html'), path.join(desk, 'Arthavi_for_Business.pdf')],
    // The Business guide is also published on arthavi.com/business/ (owner, 2026-12-22): same content, but the
    // private WhatsApp number becomes the contact page, and the export fails if the number is still there.
    [path.join(PRIVATE_DIR, 'arthavi_b2b.html'), 'public/arthavi-business-guide.pdf', 'public'],
  );
}

const WHATSAPP = /\+?91[\s-]*91581[\s-]*10065/;
const toPublic = (html) => html
  .replace(/<span>WhatsApp:\s*\+91 91581 10065<\/span>/, '<span>Help: arthavi.com/contact</span>')
  .replace(/WhatsApp:\s*\+91 91581 10065<br>/, 'Help: arthavi.com/contact<br>');

const tmp = mkdtempSync(path.join(tmpdir(), 'arthavi-guide-'));
for (const [src, out, variant] of jobs) {
  if (!existsSync(src)) {
    // The public guide must exist; a missing private copy is skipped so the others still export.
    if (src.startsWith(PRIVATE_DIR)) { console.warn(`skipped (not found): ${src}`); continue; }
    throw new Error(`missing ${src}`);
  }
  let html = readFileSync(src, 'utf8');
  if (variant === 'public') {
    html = toPublic(html);
    // Check the text only (embedded screenshots are base64 and can contain any digits by chance).
    if (WHATSAPP.test(html.replace(/data:[^"]+/g, ''))) throw new Error(`${src}: the WhatsApp number is still in the public copy`);
  }
  if (!html.includes('{{UPDATED}}')) throw new Error(`${src} has no {{UPDATED}} placeholder`);
  const filled = path.join(tmp, (variant ? `${variant}-` : '') + path.basename(src));
  writeFileSync(filled, html.replaceAll('{{UPDATED}}', UPDATED));
  const r = spawnSync(CHROME, [
    '--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${path.join(tmp, 'profile')}`,
    `--print-to-pdf=${path.resolve(out)}`, `file://${filled}`,
  ], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`Chrome failed for ${src}: ${r.stderr}`);
  // Each page object in a Chrome PDF is "/Type /Page" (not "/Pages").
  const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  console.log(`${out}: ${pages} pages (Updated ${UPDATED})`);
}
