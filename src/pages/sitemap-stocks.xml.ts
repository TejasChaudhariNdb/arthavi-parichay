import type { APIRoute } from 'astro';
import { STOCK_SEED_DATA } from '../data/stockSeedData';
import { getStockSnapshot } from '../data/topStocks';

function getLatestTradingDate(): string {
  return new Date().toISOString().split('T')[0];
}

export const GET: APIRoute = async () => {
  const lastmodDate = getLatestTradingDate();
  const baseUrl = 'https://arthavi.com';

  // share-price pages canonicalise to the overview, and financials pages are noindexed, so both are left out.
  // Overview pages get priority 1.0; sub-pages get 0.8.
  const subroutes = ['', 'dividend', 'shareholding-pattern', 'peer-comparison']; // financials is noindexed
  const urlEntries: string[] = [];

  for (const stock of STOCK_SEED_DATA) {
    if ((await getStockSnapshot(stock.slug)) === false) continue; // noindexed: no price data
    for (const sub of subroutes) {
      const path = sub ? `/stocks/${stock.slug}/${sub}/` : `/stocks/${stock.slug}/`;
      const priority = sub === '' ? '1.0' : '0.8';
      urlEntries.push(`
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lastmodDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${priority}</priority>
  </url>`);
    }
  }

  // Category pages
  const categories = ['technology', 'banking', 'finance', 'energy', 'defence', 'fmcg', 'automobile', 'healthcare', 'nifty-50', 'dividend-stocks', 'large-cap'];
  for (const cat of categories) {
    urlEntries.push(`
  <url>
    <loc>${baseUrl}/stocks/${cat}/</loc>
    <lastmod>${lastmodDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('')}
</urlset>`;

  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
