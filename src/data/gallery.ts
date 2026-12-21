export const photos = {
  'casa': { src: '/images/casa.webp', w: 1920, h: 1084 },
  'camera-baldacchino': { src: '/images/camera-baldacchino.webp', w: 1600, h: 1064 },
  'colazione': { src: '/images/colazione.webp', w: 1600, h: 1064 },
  'cantina': { src: '/images/cantina.webp', w: 444, h: 672 },
  'porto-formaggi': { src: '/images/porto-formaggi.webp', w: 1920, h: 1440 },
  'composte': { src: '/images/composte.webp', w: 1920, h: 1440 },
  'composte-tris': { src: '/images/composte-tris.webp', w: 1920, h: 1440 },
  'sottoli': { src: '/images/sottoli.webp', w: 1200, h: 1600 },
  'spiritose': { src: '/images/spiritose.webp', w: 1920, h: 1440 },
  'succhi': { src: '/images/succhi.webp', w: 1920, h: 1440 },
  'peperoncini-ripieni': { src: '/images/peperoncini-ripieni.webp', w: 1600, h: 1200 },
  'oli': { src: '/images/oli.webp', w: 1920, h: 1440 },
  'latte-virginia': { src: '/images/latte-virginia.webp', w: 1200, h: 1600 },
  'sala-tulipani': { src: '/images/sala-tulipani.webp', w: 1200, h: 1600 },
  'sala-camino': { src: '/images/sala-camino.webp', w: 768, h: 1024 },
  'chef-crostata': { src: '/images/chef-crostata.webp', w: 900, h: 1600 },
  'chef-gianfranco': { src: '/images/chef-gianfranco.webp', w: 640, h: 641 },
  'sformato-pomodoro': { src: '/images/sformato-pomodoro.webp', w: 1024, h: 768 },
  tartare: { src: '/images/tartare.webp', w: 1200, h: 1600 },
  'flan-fonduta': { src: '/images/flan-fonduta.webp', w: 1200, h: 1600 },
  'burrata-piselli': { src: '/images/burrata-piselli.webp', w: 1200, h: 1600 },
  'orto-patate': { src: '/images/orto-patate.webp', w: 1600, h: 1200 },
  'orto-patate-pianta': { src: '/images/orto-patate-pianta.webp', w: 1200, h: 1600 },
  pomodori: { src: '/images/pomodori.webp', w: 900, h: 1600 },
  basilico: { src: '/images/basilico.webp', w: 1200, h: 1600 },
  mirtilli: { src: '/images/mirtilli.webp', w: 900, h: 1600 },
  'farfalla-timo': { src: '/images/farfalla-timo.webp', w: 1200, h: 1600 },
  'oca-pulcino': { src: '/images/oca-pulcino.webp', w: 793, h: 1600 },
  'galli-galline': { src: '/images/galli-galline.webp', w: 1200, h: 1600 },
} as const;

export type PhotoId = keyof typeof photos;

/** Ordine dei gruppi e delle foto nella galleria. Testi e alt sono in i18n/copy.ts. */
export const galleryGroups = [
  { id: 'ospitalita', photos: ['casa', 'sala-tulipani', 'sala-camino', 'camera-baldacchino', 'colazione'] },
  {
    id: 'tavola',
    photos: [
      'chef-crostata',
      'sformato-pomodoro',
      'burrata-piselli',
      'tartare',
      'flan-fonduta',
      'chef-gianfranco',
    ],
  },
  {
    id: 'azienda',
    photos: ['orto-patate', 'pomodori', 'mirtilli', 'basilico', 'orto-patate-pianta', 'farfalla-timo'],
  },
  { id: 'animali', photos: ['oca-pulcino', 'galli-galline'] },
  {
    id: 'bottega',
    photos: ['composte', 'sottoli', 'composte-tris', 'succhi', 'spiritose', 'porto-formaggi', 'cantina', 'oli', 'peperoncini-ripieni', 'latte-virginia'],
  },
] as const satisfies readonly { id: string; photos: readonly PhotoId[] }[];

export type GalleryGroupId = (typeof galleryGroups)[number]['id'];
