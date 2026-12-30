import { ui, defaultLang } from './ui';

export type Lang = keyof typeof ui;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Return the matching page when it exists in the requested language. */
export function getLocalizedPath(pathname: string, lang: Lang): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  const englishToIndonesian: Record<string, string> = {
    '/': '/id',
    '/about': '/id/about',
    '/work-with-me': '/id/work-with-me',
  };
  const indonesianToEnglish: Record<string, string> = {
    '/id': '/',
    '/id/about': '/about',
    '/id/work-with-me': '/work-with-me',
  };

  if (lang === 'id') {
    if (path.startsWith('/id/')) return path;
    // Astro's i18n fallback serves the English journal page at this URL; the
    // browser translator then translates its content on demand.
    if (path.startsWith('/journal/')) return `/id${path}`;
    return englishToIndonesian[path] ?? '/id';
  }

  if (path === '/id' || path === '/id/') return '/';
  if (path.startsWith('/id/journal/')) return path.replace(/^\/id/, '');
  if (path.startsWith('/id/')) return indonesianToEnglish[path] ?? '/';
  return path;
}
