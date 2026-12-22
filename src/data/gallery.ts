export const photos = {
  'esterno': { src: '/images/esterno.webp', w: 2560, h: 1772 },
  'casa-neve': { src: '/images/casa-neve.webp', w: 800, h: 600 },
  'reception-camino': { src: '/images/reception-camino.webp', w: 900, h: 600 },
  'sala-volte': { src: '/images/sala-volte.webp', w: 1600, h: 1069 },
  'sala-vini': { src: '/images/sala-vini.webp', w: 900, h: 600 },
  'suite-righe': { src: '/images/suite-righe.webp', w: 1600, h: 1069 },
  'doppia-righe': { src: '/images/doppia-righe.webp', w: 1600, h: 1069 },
  'gnocchi-casa': { src: '/images/gnocchi-casa.webp', w: 1600, h: 1195 },
  'ravioli-mano': { src: '/images/ravioli-mano.webp', w: 803, h: 600 },
  'ravioli-piatto': { src: '/images/ravioli-piatto.webp', w: 804, h: 600 },
  'risotto-asparagi': { src: '/images/risotto-asparagi.webp', w: 1600, h: 1195 },
  'sformato-asparagi': { src: '/images/sformato-asparagi.webp', w: 1600, h: 1195 },
  'pane-forno': { src: '/images/pane-forno.webp', w: 803, h: 600 },
  'torta-mele': { src: '/images/torta-mele.webp', w: 803, h: 600 },
  'panna-cotta': { src: '/images/panna-cotta.webp', w: 1600, h: 1195 },
  'cesto-orto': { src: '/images/cesto-orto.webp', w: 1600, h: 1195 },
  'ochette': { src: '/images/ochette.webp', w: 800, h: 600 },
  'pelaverga': { src: '/images/pelaverga.webp', w: 928, h: 600 },
  'monviso-lago': { src: '/images/monviso-lago.webp', w: 2560, h: 1686 },
  'staffarda': { src: '/images/staffarda.webp', w: 1600, h: 1069 },
  'balma-boves': { src: '/images/balma-boves.webp', w: 1600, h: 1069 },
  'casa': { src: '/images/casa.webp', w: 2560, h: 1440 },
  'camera-baldacchino': { src: '/images/camera-baldacchino.webp', w: 2560, h: 1702 },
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
  'sala-tulipani': { src: '/images/sala-tulipani.webp', w: 2304, h: 3072 },
  'sala-camino': { src: '/images/sala-camino.webp', w: 1600, h: 2133 },
  'chef-crostata': { src: '/images/chef-crostata.webp', w: 900, h: 1600 },
  'chef-gianfranco': { src: '/images/chef-gianfranco.webp', w: 640, h: 641 },
  'sformato-pomodoro': { src: '/images/sformato-pomodoro.webp', w: 1024, h: 768 },
  tartare: { src: '/images/tartare.webp', w: 1200, h: 1600 },
  'flan-fonduta': { src: '/images/flan-fonduta.webp', w: 1200, h: 1600 },
  'burrata-piselli': { src: '/images/burrata-piselli.webp', w: 1200, h: 1600 },
  'orto-patate': { src: '/images/orto-patate.webp', w: 2560, h: 1920 },
  'orto-patate-pianta': { src: '/images/orto-patate-pianta.webp', w: 1200, h: 1600 },
  pomodori: { src: '/images/pomodori.webp', w: 2304, h: 4096 },
  basilico: { src: '/images/basilico.webp', w: 1200, h: 1600 },
  mirtilli: { src: '/images/mirtilli.webp', w: 900, h: 1600 },
  'farfalla-timo': { src: '/images/farfalla-timo.webp', w: 2304, h: 3072 },
  'oca-pulcino': { src: '/images/oca-pulcino.webp', w: 793, h: 1600 },
  'galli-galline': { src: '/images/galli-galline.webp', w: 1200, h: 1600 },
} as const;

export type PhotoId = keyof typeof photos;

/** Ordine dei gruppi e delle foto nella galleria. Testi e alt sono in i18n/copy.ts. */
export const galleryGroups = [
  {
    id: 'ospitalita',
    photos: [
      'esterno', 'sala-tulipani', 'reception-camino', 'camera-baldacchino', 'suite-righe', 'doppia-righe',
      'sala-camino', 'sala-volte', 'sala-vini', 'colazione', 'casa', 'casa-neve',
    ],
  },
  {
    id: 'tavola',
    photos: [
      'chef-crostata', 'sformato-pomodoro', 'burrata-piselli', 'gnocchi-casa', 'ravioli-mano', 'ravioli-piatto',
      'tartare', 'risotto-asparagi', 'sformato-asparagi', 'flan-fonduta', 'pane-forno', 'torta-mele', 'panna-cotta', 'chef-gianfranco',
    ],
  },
  {
    id: 'azienda',
    photos: ['orto-patate', 'pomodori', 'mirtilli', 'cesto-orto', 'basilico', 'orto-patate-pianta', 'farfalla-timo'],
  },
  { id: 'animali', photos: ['oca-pulcino', 'galli-galline', 'ochette'] },
  {
    id: 'bottega',
    photos: [
      'composte', 'sottoli', 'composte-tris', 'succhi', 'spiritose', 'porto-formaggi', 'pelaverga', 'cantina',
      'oli', 'peperoncini-ripieni', 'latte-virginia',
    ],
  },
  { id: 'dintorni', photos: ['monviso-lago', 'staffarda', 'balma-boves'] },
] as const satisfies readonly { id: string; photos: readonly PhotoId[] }[];

export type GalleryGroupId = (typeof galleryGroups)[number]['id'];
