/** srcset per le immagini in /public/images: versione da 800px + originale (max 1920px). */
export function srcset(src: string) {
  if (!src.endsWith('.webp')) return undefined;
  return `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} 1920w`;
}
