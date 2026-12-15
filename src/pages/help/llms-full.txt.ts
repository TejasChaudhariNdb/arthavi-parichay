import { getCollection } from 'astro:content';
import { plainText } from '../../utils/help';

// Plain-text copy of every help article for AI crawlers (linked from /llms.txt).
export async function GET() {
  const all = (await getCollection('help')).sort((x, y) => x.data.order - y.data.order);
  const parts = all.map((e) => {
    const a = e.data;
    const steps = a.steps.map((s, i) => `${i + 1}. ${s.name}: ${plainText(s.text)}`).join('\n');
    const faq = a.faq.map((f) => `Q: ${f.q}\nA: ${plainText(f.a)}`).join('\n\n');
    return [`## ${a.title}`, `URL: https://arthavi.com/help/${e.id}/`, `Updated: ${a.updated}`, '', plainText(a.summary), '', 'Steps:', steps, (e.body ?? '').trim(), faq && `\n${faq}`]
      .filter((x) => x !== undefined && x !== '')
      .join('\n');
  });
  const text = `# Arthavi Help Center\n\n> Step-by-step guides for using Arthavi (app.arthavi.com), a portfolio tracker for Indian families. Each guide has desktop and mobile screenshots on its web page.\n\n${parts.join('\n\n---\n\n')}\n`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
