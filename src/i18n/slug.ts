import type { CollectionEntry } from 'astro:content';

export function getPostSlug(post: CollectionEntry<'journal'>): string {
  const raw = post.data.slug?.trim() || post.id;
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}