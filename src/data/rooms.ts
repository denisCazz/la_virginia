export const rooms = [
  {
    id: 'suite-romantica',
    name: 'Suite romantica',
    beds: 'Matrimoniale a baldacchino',
    image: '/images/galleria-3.jpg',
    imageAlt: 'Suite romantica con letto a baldacchino e tendaggi rossi',
    text: 'Due suite con letti a baldacchino e tendaggi rosso acceso: per notti lente, fuochi lontani e il silenzio della valle.',
  },
  {
    id: 'leonardo',
    name: 'Camera di Leonardo',
    beds: 'Matrimoniale · vista Mombracco',
    image: '/images/camera-leonardo.jpg',
    imageAlt: 'Camera luminosa con vista sulle colline del Mombracco',
    text: 'Si affaccia sul Montebracco, la montagna di Leonardo, da cui il maestro prendeva la pietra per i suoi capolavori.',
  },
  {
    id: 'briganti',
    name: 'Camera dei Briganti',
    beds: 'Matrimoniale',
    image: '/images/camera-briganti.jpg',
    imageAlt: 'Camera rustica in legno e pietra, dal carattere antico',
    text: 'Sulla via del «camin dl sal» si fermavano viandanti, pellegrini e briganti. Oggi accoglie chi arriva con la stessa fame di riposo.',
  },
  {
    id: 'ruchin-biasina',
    name: 'Ruchin e Biasina',
    beds: 'Matrimoniale',
    image: '/images/camera-ruchin.jpg',
    imageAlt: 'Camera accogliente ispirata alle maschere di Revello',
    text: 'Le maschere di Revello, racconta la leggenda, si incontravano all’ombra del Mombracco, a due passi dalla locanda.',
  },
  {
    id: 'doppia',
    name: 'Camera doppia',
    beds: 'Matrimoniale o due singoli',
    image: '/images/galleria-5.jpg',
    imageAlt: 'Camera doppia in stile locanda di campagna',
    text: 'Una delle sei doppie della casa: pietra, legno, cotto e arredi delle vallate occitane. Servizi privati in ogni camera.',
  },
  {
    id: 'tripla',
    name: 'Camera tripla',
    beds: 'Matrimoniale + letto singolo',
    image: '/images/galleria-1.jpg',
    imageAlt: 'Camera tripla in legno con due letti e luce naturale',
    text: 'Per famiglie e piccole compagnie. Stessa cura rustica, un letto in più e la colazione a buffet al mattino.',
  },
] as const;

export type RoomId = (typeof rooms)[number]['id'];

export const roomIds = rooms.map((room) => room.id);

export const rates = [
  { label: 'Camera doppia matrimoniale', price: 'da 70 a 90 €', note: 'con prima colazione' },
  { label: 'Doppia uso singolo', price: 'da 50 a 60 €', note: 'con prima colazione' },
  { label: 'Camera tripla', price: 'da 90 a 105 €', note: 'con prima colazione' },
  { label: 'Mezza pensione', price: 'da 60 a 70 €', note: 'a persona' },
];

export const roomServices = [
  '6 camere doppie e 1 tripla, tutte con servizi privati',
  'Aria condizionata, TV e connessione internet',
  'Prima colazione a buffet',
  'Parcheggio privato gratuito',
  'Sala biblioteca enogastronomica e saletta relax',
];
