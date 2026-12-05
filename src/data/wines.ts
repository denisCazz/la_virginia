export const imports = [
  {
    region: 'Francia',
    title: 'Borgogna, Rodano, Loira',
    image: '/images/vino-francia.webp',
    imageAlt: 'Bottiglie di vini francesi in cantina',
    text: 'Pinot noir sottili, syrah del nord e chenins che tengono il passo dei primi di pasta e del vitello.',
    bottles: [
      { name: 'Bourgogne Pinot Noir', producer: 'Selezione della crota', note: 'Per il vitèl toné e i salumi' },
      { name: 'Crozes-Hermitage', producer: 'Rodano settentrionale', note: 'Accanto alla rolata e al brasato' },
      { name: 'Vouvray', producer: 'Loira', note: 'Con i formaggi e il Tumin dl Mel' },
    ],
  },
  {
    region: 'Spagna',
    title: 'Rioja, Ribera, Priorat',
    image: '/images/vino-spagna.webp',
    imageAlt: 'Calice di vino rosso spagnolo su tavolo rustico',
    text: 'Tempranillo e garnacha per le carni di forno e per chi vuole un sorso più caldo, da camino.',
    bottles: [
      { name: 'Rioja Reserva', producer: 'Rioja Alta', note: 'Per la rolata e i secondi di carne' },
      { name: 'Ribera del Duero', producer: 'Castiglia', note: 'Struttura per le sere d’inverno' },
      { name: 'Priorat', producer: 'Catalogna', note: 'Pochi calici, grande carattere' },
    ],
  },
  {
    region: 'Portogallo',
    title: 'Douro, Dão, Vinho Verde',
    image: '/images/vino-portogallo.webp',
    imageAlt: 'Vini portoghesi e luce calda in cantina',
    text: 'Dal verde atlantico ai rossi di scisto: una piccola flotta iberica che sorprende gli ospiti della valle.',
    bottles: [
      { name: 'Vinho Verde', producer: 'Minho', note: 'Antipasti, acciughe, pranzo d’estate' },
      { name: 'Douro tinto', producer: 'Vale do Douro', note: 'Tagliatelle alla salsiccia' },
      { name: 'Dão', producer: 'Beiras', note: 'Eleganza rustica, da tutto pasto' },
    ],
  },
] as const;

export const cellarNotes = [
  'Oltre 300 etichette tra Piemonte e importazione',
  'Degustazioni guidate di vini, salumi e formaggi',
  'Grappe e distillati alla giusta temperatura',
  'Vendita in cantina, da portare a casa',
];
