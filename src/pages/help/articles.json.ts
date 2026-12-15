import { getCollection } from 'astro:content';
import { plainText, shotUrl } from '../../utils/help';

// Feed read by the backend AI (app/services/help_center.py). Keep field names stable:
// id, title, url, summary, keywords, steps[{name,text,image,image_mobile}], faq[{q,a}], notes, updated.
export async function GET() {
  const all = await getCollection('help');
  const site = 'https://arthavi.com';
  const articles = all.map((e) => ({
    id: e.id,
    title: e.data.title,
    url: `${site}/help/${e.id}/`,
    category: e.data.category,
    summary: plainText(e.data.summary),
    keywords: e.data.keywords,
    app_path: e.data.appPath ?? null,
    steps: e.data.steps.map((s) => ({
      name: s.name,
      text: plainText(s.text),
      image: s.shot ? site + shotUrl(s.shot, 'desktop') : null,
      image_mobile: s.shot ? site + shotUrl(s.shot, 'mobile') : null,
    })),
    faq: e.data.faq.map((f) => ({ q: f.q, a: plainText(f.a) })),
    notes: (e.body ?? '').trim(),
    updated: e.data.updated,
  }));
  return new Response(JSON.stringify({ version: 1, articles }), { headers: { 'Content-Type': 'application/json' } });
}
