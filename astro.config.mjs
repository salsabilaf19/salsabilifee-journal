// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: ['en', 'id'],
    defaultLocale: 'en',
    // Untranslated content (such as journal entries) is served in English at
    // its /id URL so the browser translator can translate it on demand.
    fallback: { id: 'en' },
    routing: {
      // Keep the existing English URLs at the root and Indonesian URLs under /id.
      prefixDefaultLocale: false,
      fallbackType: 'rewrite',
    },
  },
});
