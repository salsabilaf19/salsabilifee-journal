import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { JOURNAL_CATEGORIES } from './i18n/category';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string().min(1),
    slug: z.string().optional(),
    excerpt: z.string().default(''),
    category: z.enum(JOURNAL_CATEGORIES).optional(),
    region: z.enum(['Indonesia', 'Asia', 'Europe', 'World']).default('Indonesia'),
    date: z.string().default(() => new Date().toISOString().slice(0, 10)),
    coverUrl: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };