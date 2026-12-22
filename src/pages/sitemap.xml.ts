import type { APIRoute } from 'astro';
import { locales, localePath } from '../i18n';

export const prerender = true;

const pages = ['/', '/stanze', '/cucina', '/vini', '/azienda-agricola', '/bottega', '/struttura', '/territorio', '/galleria', '/privacy'];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://www.lavirginia.it');
  const abs = (path: string) => new URL(path, base).href;
  const urls = pages
    .flatMap((page) =>
      locales.map((lang) => {
        const alternates = locales
          .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${abs(localePath(alt, page))}"/>`)
          .join('\n');
        return `  <url>\n    <loc>${abs(localePath(lang, page))}</loc>\n${alternates}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localePath('it', page))}"/>\n    <changefreq>monthly</changefreq>\n    <priority>${page === '/' ? '1.0' : '0.8'}</priority>\n  </url>`;
      })
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
