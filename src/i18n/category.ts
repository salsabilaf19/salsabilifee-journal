import type { CollectionEntry } from 'astro:content';

export const JOURNAL_CATEGORIES = [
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

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export function resolveCategory(post: CollectionEntry<'journal'>): JournalCategory {
  if (post.data.category) return post.data.category;

  const text = `${post.data.title} ${post.data.excerpt} ${post.id}`.toLowerCase();
  if (/\b(ferry|boat|ship|crossing|flight|route|itinerary|journey|trip)\b/.test(text)) {
    return 'Travel & Journeys';
  }
  if (/\b(merantau|relocat|moved|living|kost|rent|abroad|new life)\b/.test(text)) {
    return 'Life Abroad';
  }
  if (/\b(temple|mosque|church|prayer|ritual|faith|spirit)\b/.test(text)) {
    return 'Faith & Spirituality';
  }
  if (/\b(food|warung|culinary|coffee|eat|meal|siwang)\b/.test(text)) {
    return 'Food & Culinary';
  }
  if (/\b(guide|where to|best places|map)\b/.test(text)) {
    return 'City Guide';
  }
  if (/\b(history|heritage|museum|ancient|colonial)\b/.test(text)) {
    return 'History & Heritage';
  }
  if (/\b(beach|mountain|nature|slow travel|forest)\b/.test(text)) {
    return 'Nature & Slow Travel';
  }
  if (/\b(tolerance|diversity|plural|multicultural)\b/.test(text)) {
    return 'Diversity';
  }
  if (/\b(feeling|thought|journal|diary|reflect)\b/.test(text)) {
    return 'Reflections';
  }
  return 'Culture';
}