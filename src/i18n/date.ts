export function formatJournalDate(
  value: string | Date,
  style: 'short' | 'long' = 'short',
  lang: 'en' | 'id' = 'en',
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    month: style === 'short' ? 'short' : 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
