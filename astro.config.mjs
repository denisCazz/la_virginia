// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lavirginia.it',
  adapter: node({
    mode: 'standalone',
  }),
  session: false,
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
