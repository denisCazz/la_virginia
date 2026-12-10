/**
 * Prodotti della bottega. Oggi sono solo una vetrina: quando partirà l'e-commerce
 * basterà aggiungere prezzo, disponibilità e collegare il carrello.
 * Nomi e descrizioni tradotti sono in i18n/copy.ts (azienda.products).
 */
export const productMeta = [
  { id: 'confetture', image: '/images/mirtilli.webp', handmade: true, available: false },
  { id: 'succhi', image: '/images/succhi-mela.webp', position: 'center 62%', handmade: true, available: false },
  { id: 'sughi', image: '/images/pomodori.webp', handmade: true, available: false },
  { id: 'pesto', image: '/images/basilico.webp', handmade: true, available: false },
  { id: 'peperoncini', image: '/images/peperoncini-ripieni.webp', position: '65% center', handmade: true, available: false },
  { id: 'crostate', image: '/images/chef-crostata.webp', handmade: true, available: false },
  { id: 'latte', image: '/images/latte-virginia.webp', position: 'center 68%', handmade: true, available: false },
  { id: 'patate', image: '/images/orto-patate.webp', handmade: false, available: false },
  { id: 'uova', image: '/images/galli-galline.webp', handmade: false, available: false },
] as const satisfies readonly { id: string; image: string; position?: string; handmade: boolean; available: boolean }[];

export type ProductId = (typeof productMeta)[number]['id'];
