import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const JOURNAL_CATEGORIES = [
  'Culture',
  'Faith & Spirituality',
  'Diversity',
  'Travel & Journeys',
  'Life Abroad',
  'City Guide',
  'Food & Culinary',
  'Reflections',
  'History & Heritage',
  'Nature & Slow Travel',
] as const;

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    excerpt: z.string(),
    category: z.enum(JOURNAL_CATEGORIES),
    region: z.enum(['Indonesia', 'Asia', 'Europe', 'World']),
    date: z.union([z.string(), z.date()]).transform((val) =>
      val instanceof Date ? val.toISOString().slice(0, 10) : val.slice(0, 10)
    ),
    coverUrl: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };