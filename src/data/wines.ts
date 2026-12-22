import type { Lang } from '../i18n';

interface Import {
  region: string;
  title: string;
  text: string;
  /** Solo dove abbiamo una foto vera della crota. */
  image?: string;
  imageAlt?: string;
  bottles: { name: string; producer: string; note: string }[];
}

const image = '/images/porto-formaggi.webp';

/** Selezione d'importazione della pagina vini. Il Portogallo segue le bottiglie fotografate in locanda. */
export const imports: Record<Lang, Import[]> = {
  it: [
    {
      region: 'Portogallo',
      title: 'Porto Quinta do Crasto',
      image,
      imageAlt: 'Bottiglie di Porto Crasto con Castelmagno, erborinato e Toumin dal Mel',
      text: 'Dalla valle del Douro, i Porto di una sola tenuta: a fine pasto, o accanto ai formaggi delle nostre montagne.',
      bottles: [
        { name: 'Porto Tawny 10, 40 e 50 anni', producer: 'Quinta do Crasto', note: 'Lunghi affinamenti, per la fine della serata' },
        { name: 'Colheita 2005 e LBV', producer: 'Quinta do Crasto', note: 'Con Castelmagno ed erborinati' },
        { name: 'Finest Reserve', producer: 'Quinta do Crasto', note: 'Con i dolci e i piccoli frutti' },
      ],
    },
    {
      region: 'Francia',
      title: 'Borgogna, Rodano, Loira',
      text: 'Pinot noir sottili, syrah del nord e chenin che tengono il passo dei primi di pasta e del vitello.',
      bottles: [
        { name: 'Bourgogne Pinot Noir', producer: 'Borgogna', note: 'Per il vitel tuné e i salumi' },
        { name: 'Crozes-Hermitage', producer: 'Rodano settentrionale', note: 'Accanto alla rolata' },
        { name: 'Vouvray', producer: 'Loira', note: 'Con i formaggi e il Tumin dl Mel' },
      ],
    },
    {
      region: 'Spagna',
      title: 'Rioja, Ribera, Priorat',
      text: 'Tempranillo e garnacha per le carni di forno e per chi vuole un sorso più caldo, da camino.',
      bottles: [
        { name: 'Rioja Reserva', producer: 'Rioja Alta', note: 'Per la rolata e i secondi di carne' },
        { name: 'Ribera del Duero', producer: 'Castiglia', note: 'Struttura per le sere d’inverno' },
        { name: 'Priorat', producer: 'Catalogna', note: 'Pochi calici, grande carattere' },
      ],
    },
  ],
  en: [
    {
      region: 'Portugal',
      title: 'Quinta do Crasto Port',
      image,
      imageAlt: 'Bottles of Crasto Port with Castelmagno, blue cheese and Toumin dal Mel',
      text: 'From the Douro valley, the Ports of a single estate: at the end of a meal, or beside the cheeses of our mountains.',
      bottles: [
        { name: 'Tawny Port 10, 40 and 50 years', producer: 'Quinta do Crasto', note: 'Long ageing, for the end of the evening' },
        { name: 'Colheita 2005 and LBV', producer: 'Quinta do Crasto', note: 'With Castelmagno and blue cheeses' },
        { name: 'Finest Reserve', producer: 'Quinta do Crasto', note: 'With desserts and berries' },
      ],
    },
    {
      region: 'France',
      title: 'Burgundy, Rhône, Loire',
      text: 'Fine pinot noir, northern syrah and chenin that keep pace with fresh pasta and veal.',
      bottles: [
        { name: 'Bourgogne Pinot Noir', producer: 'Burgundy', note: 'With vitello tonnato and cured meats' },
        { name: 'Crozes-Hermitage', producer: 'Northern Rhône', note: 'Beside our wood-oven rolled roast' },
        { name: 'Vouvray', producer: 'Loire', note: 'With cheeses and Tumin dl Mel' },
      ],
    },
    {
      region: 'Spain',
      title: 'Rioja, Ribera, Priorat',
      text: 'Tempranillo and garnacha for roasts, and for those who want a warmer glass by the fire.',
      bottles: [
        { name: 'Rioja Reserva', producer: 'Rioja Alta', note: 'For roasts and meat dishes' },
        { name: 'Ribera del Duero', producer: 'Castile', note: 'Structure for winter evenings' },
        { name: 'Priorat', producer: 'Catalonia', note: 'Few glasses, great character' },
      ],
    },
  ],
  fr: [
    {
      region: 'Portugal',
      title: 'Porto Quinta do Crasto',
      image,
      imageAlt: 'Bouteilles de Porto Crasto avec Castelmagno, fromage persillé et Toumin dal Mel',
      text: 'De la vallée du Douro, les Portos d’un seul domaine : en fin de repas, ou avec les fromages de nos montagnes.',
      bottles: [
        { name: 'Porto Tawny 10, 40 et 50 ans', producer: 'Quinta do Crasto', note: 'Longs élevages, pour finir la soirée' },
        { name: 'Colheita 2005 et LBV', producer: 'Quinta do Crasto', note: 'Avec Castelmagno et fromages persillés' },
        { name: 'Finest Reserve', producer: 'Quinta do Crasto', note: 'Avec les desserts et les petits fruits' },
      ],
    },
    {
      region: 'France',
      title: 'Bourgogne, Rhône, Loire',
      text: 'Pinots noirs fins, syrahs du nord et chenins qui accompagnent les pâtes et le veau.',
      bottles: [
        { name: 'Bourgogne Pinot Noir', producer: 'Bourgogne', note: 'Avec le vitello tonnato et la charcuterie' },
        { name: 'Crozes-Hermitage', producer: 'Rhône septentrional', note: 'Avec la roulade au four à bois' },
        { name: 'Vouvray', producer: 'Loire', note: 'Avec les fromages et le Tumin dl Mel' },
      ],
    },
    {
      region: 'Espagne',
      title: 'Rioja, Ribera, Priorat',
      text: 'Tempranillo et garnacha pour les viandes au four, et pour qui veut un verre plus chaleureux au coin du feu.',
      bottles: [
        { name: 'Rioja Reserva', producer: 'Rioja Alta', note: 'Pour les rôtis et les viandes' },
        { name: 'Ribera del Duero', producer: 'Castille', note: 'De la structure pour les soirs d’hiver' },
        { name: 'Priorat', producer: 'Catalogne', note: 'Peu de verres, grand caractère' },
      ],
    },
  ],
};
