import { photos } from '../data/gallery';

const widths = new Map<string, number>(Object.values(photos).map((p) => [p.src, p.w]));

/**
 * srcset per le immagini in /public/images: versione da 800px + originale,
 * con in mezzo quella da 1600px per le foto più larghe di 1920px.
 */
export function srcset(src: string) {
  if (!src.endsWith('.webp')) return undefined;
  const w = widths.get(src) ?? 1200;
  const at = (n: number) => `${src.replace(/\.webp$/, `-${n}.webp`)} ${n}w`;
  return [...(w > 800 ? [at(800)] : []), ...(w > 1920 ? [at(1600)] : []), `${src} ${w}w`].join(', ');
}
