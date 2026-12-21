/**
 * Prodotti della bottega. Le foto sono quelle dell'azienda, in public/images/prodotti
 * (`<id>.webp` 3:4 e `<id>-480.webp`); per i prodotti dell'orto si indica `image`.
 * Nomi e descrizioni tradotti sono in i18n/shop.ts. I prezzi non sono pubblicati:
 * la lista composta sulla pagina parte come messaggio WhatsApp.
 */
export const shopGroups = [
  {
    id: 'composte',
    products: ['ramassin', 'ciliegia', 'frutti-di-bosco', 'mirtillo', 'albicocca', 'pesche-amaretti-cacao', 'mela-arance', 'fichi', 'spiritose'],
  },
  {
    id: 'verdure',
    products: ['antipasto', 'giardiniera', 'peperoni-acciughe', 'zucchine', 'melanzane', 'peperoncini', 'bagnetto-rosso'],
  },
  { id: 'succhi', products: ['succo-mela', 'succo-mela-mirtilli'] },
  { id: 'crota', products: ['porto', 'olio', 'latte'] },
  { id: 'cascina', products: ['sugo', 'pesto', 'crostata', 'patate', 'uova'] },
] as const;

export type ShopGroupId = (typeof shopGroups)[number]['id'];
export type ProductId = (typeof shopGroups)[number]['products'][number];

/** Prodotti senza confezione fotografata: foto dell'orto e della cascina. */
const farmImages: Partial<Record<ProductId, string>> = {
  sugo: '/images/pomodori.webp',
  pesto: '/images/basilico.webp',
  crostata: '/images/chef-crostata.webp',
  patate: '/images/orto-patate.webp',
  uova: '/images/galli-galline.webp',
};

export function productImage(id: ProductId) {
  const farm = farmImages[id];
  if (farm) return { src: farm.replace(/\.webp$/, '-800.webp'), srcset: undefined };
  const base = `/images/prodotti/${id}`;
  return { src: `${base}-480.webp`, srcset: `${base}-480.webp 480w, ${base}.webp 800w` };
}

/** In evidenza nella home e nella pagina dell'azienda agricola. */
export const featuredProducts: ProductId[] = ['ramassin', 'antipasto', 'succo-mela-mirtilli', 'peperoncini'];
