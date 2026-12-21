# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing and SEO site for Arthavi at `https://arthavi.com` (Astro 6, static output). It funnels visitors to the user app (`https://app.arthavi.com/register` and `/demo`). It is a separate repo from the app and backend in `../arthavi/`.

## Commands

```bash
npm install
npm run dev               # localhost:4321
npm run build             # astro build, then postbuild: validate-schema
npm run validate:schema   # re-run JSON-LD validation against an existing dist/
npm run preview
```

There are no tests. IndexNow (`scripts/indexnow-ping.mjs`) runs only in the deploy job after a push, submitting just the `src/pages` files and `src/content/help` articles changed in that push (Bing flags full-site batches).

Deployment: `.github/workflows/` builds with `withastro/action` and deploys to GitHub Pages on push to `main`, plus a weekday cron (12:30 UTC) so NSE pages and sitemap `lastmod` stay fresh. `CNAME` = arthavi.com. `dist/` is gitignored. Env: `PUBLIC_POSTHOG_KEY`, `PUBLIC_POSTHOG_HOST` (set in the workflow).

## Architecture

**Routing**: file-based pages in `src/pages/`, with `trailingSlash: 'always'`. Content is mostly one `.astro` file per page (blog posts, comparisons in `compare/`, `alternatives/`, `arthavi-vs-*`, calculators in `tools/` and `*-calculator.astro`, guides). The one content collection is the Help Center (below). Legacy `.html` URLs are mapped in the `redirects` block of `astro.config.mjs`; when moving or renaming a page, add a redirect there.

**Layout & SEO** (`src/layouts/Layout.astro`): every page passes `title`, `description`, optional `keywords`, `schema` (a JSON-LD string), `canonical` (defaults to `https://arthavi.com` + path), `noindex`, and `breadcrumb`. The layout merges the page schema into a site-wide `@graph` via `buildPageGraph()` in `src/utils/schemaGenerator.ts` (stable `@id`s for organization, founder, website, and software application). It also loads GA (gtag) and PostHog (autocapture off; tracks `demo_clicked` and `create_account_clicked` on CTA clicks). The build fails if `scripts/validate-schema.mjs` finds invalid JSON-LD in `dist/`.

**Sitemaps**: custom endpoints `src/pages/sitemap-*.xml.ts` (the `@astrojs/sitemap` package is installed but not configured). `src/utils/sitemapData.ts` scans `src/pages/` automatically, so new pages are included without registration. It categorizes by URL: `/tools/` or `calculator` → tools; `/blog/`, `/guides/`, `how-to-` → guides; `/alternatives/`, `/compare/`, `arthavi-vs-` → comparisons; everything else → pages. `lastmod` comes from `dateModified`/`datePublished`-style strings in the file, falling back to file mtime. Pages using `Astro.redirect(` and `/404/` are skipped. `stocks/` has its own sitemap.

**Stock pages** (`src/pages/stocks/`): static paths are generated from `src/data/stockSeedData.ts`. Live data is fetched **in the browser** from the backend's public API (`/api/public/stocks/{slug}`) at `https://setu2.arthavi.com` (`localhost:8000` on localhost). Slugs must match `../arthavi/backend/app/services/stock_seed_data.py`, and the backend CORS must allow arthavi.com.

**NSE pages** (`nse-corporate-actions-today`, `nse-board-meetings-financial-results`): fetch NSE RSS feeds at build time, with a client-side refresh through a proxy.

**Calculators**: logic is inline `<script>` in each page. `tools/xirr-calculator.astro` uses a 365.25-day year (matching the backend `app/utils/xirr.py`), but its on-page formula text and FAQ schema say 365; keep them consistent if changing either.

**Other files**: `public/llms.txt` and `llms-full.txt` are hand-maintained AI-crawler summaries; the two hex-named `.txt` files in `public/` are IndexNow key files (don't delete). `convert.py` and `convert_pages.py` are one-off scripts from the HTML→Astro migration. `.agents/skills/` holds SEO skills (keyword research, meta tags, schema markup, internal linking, content writing).

## Help Center (`/help/`)

One Markdown file per article in `src/content/help/<slug>.md` (schema in `src/content.config.ts`: title ≤60, description ≤160, `summary` = the direct answer, `keywords` = phrases users type, `steps` with optional `shot`, `faq`, `related`, `updated`). The same files build:
- `/help/` and `/help/<slug>/` (`src/pages/help/`), with TechArticle + HowTo + FAQPage JSON-LD and desktop + mobile screenshots per step;
- `/help/articles.json`, which Arthavi AI loads (`../arthavi/backend/app/services/help_center.py`, refreshed every 6 h). Keep its field names stable;
- `/help/llms-full.txt` for AI crawlers (linked from `public/llms.txt`). The sitemap lists articles from the Markdown files.

Screenshots: `public/images/help/<shot>-desktop.webp` / `-mobile.webp`, captured from the public read-only demo by `node scripts/help-screenshots.mjs [id-prefix ...]` (installed Google Chrome, no npm deps). Shots are listed in `scripts/help-shots.mjs`. The script masks the demo owner's name, email, PAN, folio numbers and referral code, and refuses to save an image where any still shows. Look at new images before committing.

**Keeping it current (required):** when a feature is added or its steps change in the app, add or update its article here in the same piece of work, and bump `updated`. When a UI change alters a screen that an article shows, re-run the script for those shot ids. Write only what the app actually does (read the component or try it in the demo); use the exact button and menu labels from the UI.

## Feature guide PDF (keep it current)

`public/arthavi-feature-guide.pdf` (linked from /features/, /help/ and the app's Settings → Download feature guide) is printed from `guide/arthavi-feature-guide.html`, which sits outside `src/pages` so Astro doesn't build it. Each section is a table: Feature / How to use it / Benefit, with steps taken from the Help Center articles. Re-export with `node scripts/export-feature-guide.mjs` (installed Google Chrome, no npm deps). It fills `{{UPDATED}}` on the cover with the current month and prints the page count (11 today). Each section's table must stay on one page (`.sec { break-inside: avoid }`), so look at the PDF after a big change.

There are two private versions with the same content: `arthavi_b2c.html` (WhatsApp number instead of the contact page) and `arthavi_b2b.html` (Arthavi for Business, with B2B pricing). They live in `../feature-guide-private/`, which is not a git repo. **This repo is public: never copy them or the WhatsApp number in here.** Business plan prices are public on `/business/` (owner's decision 2026-12-21); keep that page in step with the admin plan catalogue. `/business/terms/`, `/business/refund-policy/` and `/business/privacy/` are the Business policies (noindex); the consumer `/terms/`, `/privacy/` and `/pricing/` stay "free for investors". `node scripts/export-feature-guide.mjs --private` also writes them to `~/Desktop/Arthavi_Feature_Guide.pdf` and `~/Desktop/Arthavi_for_Business.pdf`. It also writes `public/arthavi-business-guide.pdf` (linked from `/business/`): the Business guide with the WhatsApp number swapped for the contact page; the export fails if the number is still in it. Its screenshots come from `../feature-guide-private/business-meeting/` (demo data) via `add_guide_screens.py`.

**Keeping it current (required):** when a feature is added, or a button or menu label or step changes, update the matching row in all three HTML files, then re-run the export (with `--private`) in the same piece of work, next to the Help Center update. Write only what the app actually does, with the exact UI labels.
