// Every stock page gets real numbers baked into the static HTML at build time (search engines and AI crawlers
// do not run the page's JavaScript). The daily GitHub Actions build keeps them fresh.
const API = 'https://setu2.arthavi.com/api/public/stocks/';
const cache = new Map<string, Promise<any | null>>();

// Build-time snapshot from Arthavi's public stock API (Yahoo Finance data). Resolves to the data, to false when the
// API answered but has no price (page is noindexed), or to null when the fetch failed (page keeps placeholders and
// stays indexed, so an API outage during a build never noindexes the whole stock section).
export function getStockSnapshot(slug: string): Promise<any | false | null> {
  if (!cache.has(slug)) {
    cache.set(slug, fetch(API + slug, { signal: AbortSignal.timeout(10000) })
      .then((r) => (r.ok ? r.json() : r.status === 404 ? false : null))
      .then((d) => (d ? (d.price > 0 ? d : false) : d))
      .catch(() => null));
  }
  return cache.get(slug)!;
}

// shortcut: backend multiplies yfinance dividendYield by 100 although yfinance already returns a percent (1.91 -> 191);
// drop this once backend stock_detail_updater.py stops multiplying. No listed stock yields over 25%.
export const normaliseYield = (y: number | null | undefined) => (y == null ? null : y > 25 ? +(y / 100).toFixed(2) : y);
