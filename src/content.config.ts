import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Help center articles: src/content/help/<slug>.md → /help/<slug>/
// The same files feed the public pages, /help/articles.json (read by Arthavi AI in the backend)
// and /help/llms-full.txt (for AI crawlers). Screenshots: public/images/help/<shot>-desktop.webp / -mobile.webp,
// captured by scripts/help-screenshots.mjs.
export const HELP_CATEGORIES = {
  'getting-started': 'Importing your investments',
  'family': 'Family profiles',
  'holdings': 'Tracking your assets',
  'analytics': 'Returns and analytics',
  'account': 'Account and data',
  'business': 'Arthavi Business (for advisors)',
} as const;

const help = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/help' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    summary: z.string(), // one-paragraph direct answer, shown first on the page and given to the AI
    category: z.enum(Object.keys(HELP_CATEGORIES) as [keyof typeof HELP_CATEGORIES]),
    order: z.number(),
    updated: z.coerce.date().transform((d) => d.toISOString().slice(0, 10)), // YAML reads 2026-12-15 as a date
    appPath: z.string().optional(), // where the feature lives in app.arthavi.com
    keywords: z.array(z.string()), // phrases users type; the AI matcher scores on these
    steps: z.array(z.object({ name: z.string(), text: z.string(), shot: z.string().optional() })),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { help };
