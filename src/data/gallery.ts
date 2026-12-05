export const photos = {
  'sala-tulipani': { src: '/images/sala-tulipani.jpg', w: 1200, h: 1600 },
  'sala-camino': { src: '/images/sala-camino.jpg', w: 768, h: 1024 },
  'galleria-3': { src: '/images/galleria-3.jpg', w: 1600, h: 1067 },
  'galleria-5': { src: '/images/galleria-5.jpg', w: 1600, h: 2400 },
  'galleria-1': { src: '/images/galleria-1.jpg', w: 1920, h: 1280 },
  'chef-crostata': { src: '/images/chef-crostata.jpg', w: 900, h: 1600 },
  'chef-gianfranco': { src: '/images/chef-gianfranco.jpg', w: 640, h: 641 },
  'sformato-pomodoro': { src: '/images/sformato-pomodoro.jpg', w: 1024, h: 768 },
  tartare: { src: '/images/tartare.jpg', w: 1200, h: 1600 },
  'flan-fonduta': { src: '/images/flan-fonduta.jpg', w: 1200, h: 1600 },
  'burrata-piselli': { src: '/images/burrata-piselli.jpg', w: 1200, h: 1600 },
  'galleria-2': { src: '/images/galleria-2.jpg', w: 600, h: 904 },
  tagliatelle: { src: '/images/tagliatelle.jpg', w: 1600, h: 1067 },
  'orto-patate': { src: '/images/orto-patate.jpg', w: 1600, h: 1200 },
  'orto-patate-pianta': { src: '/images/orto-patate-pianta.jpg', w: 1200, h: 1600 },
  pomodori: { src: '/images/pomodori.jpg', w: 900, h: 1600 },
  basilico: { src: '/images/basilico.jpg', w: 1200, h: 1600 },
  mirtilli: { src: '/images/mirtilli.jpg', w: 900, h: 1600 },
  'farfalla-timo': { src: '/images/farfalla-timo.jpg', w: 1200, h: 1600 },
  'oca-pulcino': { src: '/images/oca-pulcino.jpg', w: 793, h: 1600 },
  'galli-galline': { src: '/images/galli-galline.jpg', w: 1200, h: 1600 },
  monviso: { src: '/images/monviso.jpg', w: 1920, h: 1052 },
  'galleria-6': { src: '/images/galleria-6.jpg', w: 1920, h: 1440 },
  struttura: { src: '/images/struttura.jpg', w: 1920, h: 1440 },
} as const;

export type PhotoId = keyof typeof photos;

/** Ordine dei gruppi e delle foto nella galleria. Testi e alt sono in i18n/copy.ts. */
export const galleryGroups = [
  { id: 'ospitalita', photos: ['sala-tulipani', 'sala-camino', 'galleria-3', 'galleria-5', 'galleria-1'] },
  {
    id: 'tavola',
    photos: [
      'chef-crostata',
      'sformato-pomodoro',
      'burrata-piselli',
      'tartare',
      'flan-fonduta',
      'chef-gianfranco',
      'galleria-2',
      'tagliatelle',
    ],
  },
  {
    id: 'azienda',
    photos: ['orto-patate', 'pomodori', 'mirtilli', 'basilico', 'orto-patate-pianta', 'farfalla-timo'],
  },
  { id: 'animali', photos: ['oca-pulcino', 'galli-galline'] },
  { id: 'dintorni', photos: ['monviso', 'galleria-6', 'struttura'] },
] as const satisfies readonly { id: string; photos: readonly PhotoId[] }[];

export type GalleryGroupId = (typeof galleryGroups)[number]['id'];
