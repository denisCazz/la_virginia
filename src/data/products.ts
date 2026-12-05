/**
 * Prodotti della bottega. Oggi sono solo una vetrina: quando partirà l'e-commerce
 * basterà aggiungere prezzo, disponibilità e collegare il carrello.
 * Nomi e descrizioni tradotti sono in i18n/copy.ts (azienda.products).
 */
export const productMeta = [
  { id: 'confetture', image: '/images/mirtilli.jpg', handmade: true, available: false },
  { id: 'sughi', image: '/images/pomodori.jpg', handmade: true, available: false },
  { id: 'pesto', image: '/images/basilico.jpg', handmade: true, available: false },
  { id: 'crostate', image: '/images/chef-crostata.jpg', handmade: true, available: false },
  { id: 'patate', image: '/images/orto-patate.jpg', handmade: false, available: false },
  { id: 'uova', image: '/images/galli-galline.jpg', handmade: false, available: false },
] as const;

export type ProductId = (typeof productMeta)[number]['id'];
