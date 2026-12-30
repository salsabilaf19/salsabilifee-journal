import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum(['Culture', 'Religion', 'Diversity', 'City Guide']),
    region: z.enum(['Indonesia', 'Asia', 'Europe', 'World']),
    date: z.coerce.string(),
    coverUrl: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };