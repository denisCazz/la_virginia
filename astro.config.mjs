// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // Dominio pubblico usato per canonical, Open Graph e sitemap. Su staging impostare SITE_URL in fase di build,
  // altrimenti le anteprime social puntano a immagini su www.lavirginia.it.
  site: process.env.SITE_URL || 'https://www.lavirginia.it',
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
