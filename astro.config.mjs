// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: ['en', 'id'],
    defaultLocale: 'en',
    routing: {
      // Keep the existing English URLs at the root and Indonesian URLs under /id.
      prefixDefaultLocale: false,
    },
  },
});
