import type { ProductId, ShopGroupId } from '../data/shop';

interface ShopCopy {
  metaTitle: string;
  metaDesc: string;
  nav: string;
  brand: string;
  title: string;
  lead: string;
  imageAlt: string;
  cta: string;
  howTitle: string;
  how: string[];
  add: string;
  remove: string;
  more: string;
  quantity: string;
  one: string;
  many: string;
  send: string;
  clear: string;
  listLabel: string;
  waIntro: string;
  waOutro: string;
  note: string;
  teaserTitle: string;
  teaserLead: string;
  teaserCta: string;
  groups: Record<ShopGroupId, { title: string; lead: string }>;
  products: Record<ProductId, { name: string; text: string }>;
}

const it: ShopCopy = {
  metaTitle: 'La bottega: composte, sott’oli e succhi | Agriturismo la Virginia',
  metaDesc: 'Composte di frutta, verdure sott’olio, succhi di mela bio e Porto della crota: scegli i prodotti de la Virginia e ordinali su WhatsApp.',
  nav: 'Bottega',
  brand: 'La bottega',
  title: 'La Virginia, da portare a casa',
  lead: 'Composte, verdure in vasetto, succhi di mela e qualche bottiglia della crota. Scegli, mandaci la lista e ti rispondiamo noi.',
  imageAlt: 'Sette vasetti di composta La Virginia su un asse di legno in giardino',
  cta: 'Scegli i prodotti',
  howTitle: 'Come si ordina',
  how: [
    'Aggiungi alla lista quello che ti piace',
    'Invia la lista su WhatsApp: il messaggio è già scritto',
    'Ti confermiamo disponibilità, prezzo e ritiro',
  ],
  add: 'Aggiungi',
  remove: 'Togli uno',
  more: 'Aggiungi uno',
  quantity: 'Quantità',
  one: 'prodotto in lista',
  many: 'prodotti in lista',
  send: 'Invia su WhatsApp',
  clear: 'Svuota',
  listLabel: 'La tua lista',
  waIntro: 'Ciao! Vorrei ordinare dalla bottega de la Virginia:',
  waOutro: 'Mi confermate disponibilità e prezzo? Grazie!',
  note: 'Ingredienti, allergeni e valori nutrizionali sono riportati in etichetta. Per qualsiasi dubbio, chiedici prima di ordinare.',
  teaserTitle: 'La bottega della Virginia',
  teaserLead: 'Composte, sott’oli e succhi da portare via dopo cena o da ordinare con un messaggio.',
  teaserCta: 'Vai alla bottega',
  groups: {
    composte: { title: 'Composte di frutta', lead: 'Per la colazione, le crostate e il tagliere dei formaggi.' },
    verdure: { title: 'Sott’oli, verdure e salse', lead: 'L’antipasto pronto da aprire, come in locanda.' },
    succhi: { title: 'Succhi di mela', lead: 'Biologici, con i soli zuccheri della frutta. Bottiglia da 1 litro o formato piccolo.' },
    crota: { title: 'Dalla crota', lead: 'Porto e olio della Quinta do Crasto, nella valle del Douro, e un ricordo del Monviso.' },
    cascina: { title: 'Dall’orto e dalla cucina', lead: 'Prodotti di stagione: scrivici per sapere cosa c’è in questi giorni.' },
  },
  products: {
    ramassin: { name: 'Composta di ramassin', text: 'La piccola susina del Saluzzese.' },
    ciliegia: { name: 'Composta di ciliegia', text: 'Su pane e burro, o con un formaggio fresco.' },
    'frutti-di-bosco': { name: 'Composta di frutti di bosco', text: 'Per yogurt, crostate e colazioni.' },
    mirtillo: { name: 'Composta di mirtillo', text: 'Il frutto simbolo dei nostri cespugli.' },
    albicocca: { name: 'Composta di albicocca', text: 'La classica per la crostata.' },
    'pesche-amaretti-cacao': { name: 'Composta di pesche, amaretti e cacao', text: 'Come le pesche ripiene alla piemontese.' },
    'mela-arance': { name: 'Composta di mela e arance', text: 'Dolce e agrumata.' },
    fichi: { name: 'Composta di fichi', text: 'Compagna naturale dei formaggi.' },
    spiritose: { name: 'Le Spiritose', text: 'Mirtillo, mela e rosmarino.' },
    antipasto: { name: 'Antipasto del contadino', text: 'Verdure miste in salsa di pomodoro. 290 g.' },
    giardiniera: { name: 'Giardiniera in agrodolce', text: 'Con salumi e bolliti. 290 g.' },
    'peperoni-acciughe': { name: 'Peperoni con acciughe', text: 'Un antipasto piemontese in vasetto. 290 g.' },
    zucchine: { name: 'Zucchine con peperoncino', text: 'Per chi ama un tocco piccante. 290 g.' },
    melanzane: { name: 'Melanzane sott’olio', text: 'Sul pane, o nel tagliere. 290 g.' },
    peperoncini: { name: 'Peperoncini ripieni', text: 'Uno tira l’altro, all’aperitivo.' },
    'bagnetto-rosso': { name: 'Bagnetto rosso', text: 'Per carni, bolliti, uova sode e formaggio fresco. 190 g.' },
    'succo-mela': { name: 'Succo di mela', text: 'Bio, solo zuccheri della frutta.' },
    'succo-mela-mirtilli': { name: 'Succo di mela e mirtilli', text: 'Bio, solo zuccheri della frutta.' },
    porto: { name: 'Porto Crasto', text: 'Tawny 10, 40 e 50 anni, Colheita, LBV e Finest Reserve.' },
    olio: { name: 'Olio extravergine Quinta do Crasto', text: 'Selection e Premium, dal Portogallo.' },
    latte: { name: 'Scatole in latta La Virginia', text: 'Illustrate con il Monviso e Ostana.' },
    sugo: { name: 'Sugo di pomodoro', text: 'Pomodori dell’orto e basilico.' },
    pesto: { name: 'Pesto di basilico', text: 'Basilico dell’orto, pestato a mano.' },
    crostata: { name: 'Crostata ai frutti di bosco', text: 'Su ordinazione, da ritirare in agriturismo.' },
    patate: { name: 'Patate dell’orto', text: 'Di stagione, a cassette.' },
    uova: { name: 'Uova del cortile', text: 'Da galline allevate all’aperto.' },
  },
};

const en: ShopCopy = {
  metaTitle: 'The farm shop: fruit preserves, vegetables and juices | Agriturismo la Virginia',
  metaDesc: 'Fruit preserves, vegetables in oil, organic apple juice and Port from our cellar: choose la Virginia products and order them on WhatsApp.',
  nav: 'Farm shop',
  brand: 'The farm shop',
  title: 'La Virginia, to take home',
  lead: 'Fruit preserves, vegetables in jars, apple juices and a few bottles from the cellar. Choose, send us the list and we will reply.',
  imageAlt: 'Seven jars of La Virginia fruit preserves on a wooden board in the garden',
  cta: 'Choose products',
  howTitle: 'How to order',
  how: [
    'Add what you like to your list',
    'Send the list on WhatsApp: the message is already written',
    'We confirm availability, price and collection',
  ],
  add: 'Add',
  remove: 'Remove one',
  more: 'Add one',
  quantity: 'Quantity',
  one: 'product on your list',
  many: 'products on your list',
  send: 'Send on WhatsApp',
  clear: 'Clear',
  listLabel: 'Your list',
  waIntro: 'Hello! I would like to order from the la Virginia shop:',
  waOutro: 'Could you confirm availability and price? Thank you!',
  note: 'Ingredients, allergens and nutritional values are on the label. If in doubt, ask us before ordering.',
  teaserTitle: 'The la Virginia farm shop',
  teaserLead: 'Preserves, vegetables in oil and juices to take away after dinner or order with a message.',
  teaserCta: 'Visit the shop',
  groups: {
    composte: { title: 'Fruit preserves', lead: 'For breakfast, tarts and the cheese board.' },
    verdure: { title: 'Vegetables and sauces', lead: 'Starters ready to open, just like at the inn.' },
    succhi: { title: 'Apple juices', lead: 'Organic, with only the sugars of the fruit. One-litre bottle or small size.' },
    crota: { title: 'From the cellar', lead: 'Port and olive oil from Quinta do Crasto, in the Douro valley, and a keepsake of Monviso.' },
    cascina: { title: 'From the garden and kitchen', lead: 'Seasonal products: write to us to find out what we have right now.' },
  },
  products: {
    ramassin: { name: 'Ramassin plum preserve', text: 'The small plum of the Saluzzo area.' },
    ciliegia: { name: 'Cherry preserve', text: 'On bread and butter, or with fresh cheese.' },
    'frutti-di-bosco': { name: 'Mixed berry preserve', text: 'For yoghurt, tarts and breakfasts.' },
    mirtillo: { name: 'Blueberry preserve', text: 'The fruit our bushes are known for.' },
    albicocca: { name: 'Apricot preserve', text: 'The classic choice for a tart.' },
    'pesche-amaretti-cacao': { name: 'Peach, amaretti and cocoa preserve', text: 'Like Piedmontese stuffed peaches.' },
    'mela-arance': { name: 'Apple and orange preserve', text: 'Sweet, with a citrus note.' },
    fichi: { name: 'Fig preserve', text: 'A natural partner for cheese.' },
    spiritose: { name: 'Le Spiritose', text: 'Blueberry, apple and rosemary.' },
    antipasto: { name: 'Farmer’s antipasto', text: 'Mixed vegetables in tomato sauce. 290 g.' },
    giardiniera: { name: 'Sweet and sour giardiniera', text: 'Pickled vegetables for cured and boiled meats. 290 g.' },
    'peperoni-acciughe': { name: 'Peppers with anchovies', text: 'A Piedmontese starter in a jar. 290 g.' },
    zucchine: { name: 'Courgettes with chilli', text: 'For those who like a little heat. 290 g.' },
    melanzane: { name: 'Aubergines in oil', text: 'On bread or on a sharing board. 290 g.' },
    peperoncini: { name: 'Stuffed chilli peppers', text: 'One leads to another, with an aperitif.' },
    'bagnetto-rosso': { name: 'Bagnetto rosso', text: 'Red sauce for meats, boiled eggs and fresh cheese. 190 g.' },
    'succo-mela': { name: 'Apple juice', text: 'Organic, only fruit sugars.' },
    'succo-mela-mirtilli': { name: 'Apple and blueberry juice', text: 'Organic, only fruit sugars.' },
    porto: { name: 'Crasto Port', text: 'Tawny 10, 40 and 50 years, Colheita, LBV and Finest Reserve.' },
    olio: { name: 'Quinta do Crasto extra virgin olive oil', text: 'Selection and Premium, from Portugal.' },
    latte: { name: 'La Virginia tins', text: 'Illustrated with Monviso and Ostana.' },
    sugo: { name: 'Tomato sauce', text: 'Garden tomatoes and basil.' },
    pesto: { name: 'Basil pesto', text: 'Garden basil, pounded by hand.' },
    crostata: { name: 'Berry tart', text: 'Made to order, to collect at the inn.' },
    patate: { name: 'Garden potatoes', text: 'In season, by the crate.' },
    uova: { name: 'Farmyard eggs', text: 'From free-range hens.' },
  },
};

const fr: ShopCopy = {
  metaTitle: 'La boutique : compotées, légumes et jus | Agriturismo la Virginia',
  metaDesc: 'Compotées de fruits, légumes à l’huile, jus de pomme bio et Porto de la cave : choisissez les produits de la Virginia et commandez sur WhatsApp.',
  nav: 'Boutique',
  brand: 'La boutique',
  title: 'La Virginia, à emporter chez vous',
  lead: 'Compotées de fruits, légumes en bocal, jus de pomme et quelques bouteilles de la cave. Choisissez, envoyez-nous la liste et nous vous répondons.',
  imageAlt: 'Sept bocaux de compotée La Virginia sur une planche en bois au jardin',
  cta: 'Choisir les produits',
  howTitle: 'Comment commander',
  how: [
    'Ajoutez à la liste ce qui vous plaît',
    'Envoyez la liste sur WhatsApp : le message est déjà écrit',
    'Nous confirmons disponibilité, prix et retrait',
  ],
  add: 'Ajouter',
  remove: 'En retirer un',
  more: 'En ajouter un',
  quantity: 'Quantité',
  one: 'produit dans la liste',
  many: 'produits dans la liste',
  send: 'Envoyer sur WhatsApp',
  clear: 'Vider',
  listLabel: 'Votre liste',
  waIntro: 'Bonjour ! Je souhaite commander à la boutique de la Virginia :',
  waOutro: 'Pouvez-vous me confirmer la disponibilité et le prix ? Merci !',
  note: 'Les ingrédients, allergènes et valeurs nutritionnelles figurent sur l’étiquette. En cas de doute, demandez-nous avant de commander.',
  teaserTitle: 'La boutique de la Virginia',
  teaserLead: 'Compotées, légumes à l’huile et jus à emporter après le dîner ou à commander par message.',
  teaserCta: 'Voir la boutique',
  groups: {
    composte: { title: 'Compotées de fruits', lead: 'Pour le petit-déjeuner, les tartes et le plateau de fromages.' },
    verdure: { title: 'Légumes et sauces', lead: 'L’antipasto prêt à ouvrir, comme à l’auberge.' },
    succhi: { title: 'Jus de pomme', lead: 'Biologiques, avec les seuls sucres du fruit. Bouteille d’un litre ou petit format.' },
    crota: { title: 'De la cave', lead: 'Porto et huile de la Quinta do Crasto, dans la vallée du Douro, et un souvenir du Monviso.' },
    cascina: { title: 'Du potager et de la cuisine', lead: 'Produits de saison : écrivez-nous pour savoir ce qu’il y a en ce moment.' },
  },
  products: {
    ramassin: { name: 'Compotée de ramassin', text: 'La petite prune du pays de Saluzzo.' },
    ciliegia: { name: 'Compotée de cerise', text: 'Sur du pain beurré ou avec un fromage frais.' },
    'frutti-di-bosco': { name: 'Compotée de fruits des bois', text: 'Pour yaourts, tartes et petits-déjeuners.' },
    mirtillo: { name: 'Compotée de myrtille', text: 'Le fruit emblème de nos arbustes.' },
    albicocca: { name: 'Compotée d’abricot', text: 'La classique pour la tarte.' },
    'pesche-amaretti-cacao': { name: 'Compotée de pêches, amaretti et cacao', text: 'Comme les pêches farcies à la piémontaise.' },
    'mela-arance': { name: 'Compotée de pomme et oranges', text: 'Douce, avec une note d’agrumes.' },
    fichi: { name: 'Compotée de figues', text: 'La compagne naturelle des fromages.' },
    spiritose: { name: 'Le Spiritose', text: 'Myrtille, pomme et romarin.' },
    antipasto: { name: 'Antipasto du paysan', text: 'Légumes variés en sauce tomate. 290 g.' },
    giardiniera: { name: 'Giardiniera aigre-douce', text: 'Avec charcuteries et viandes bouillies. 290 g.' },
    'peperoni-acciughe': { name: 'Poivrons aux anchois', text: 'Une entrée piémontaise en bocal. 290 g.' },
    zucchine: { name: 'Courgettes au piment', text: 'Pour ceux qui aiment une note piquante. 290 g.' },
    melanzane: { name: 'Aubergines à l’huile', text: 'Sur du pain ou en planche. 290 g.' },
    peperoncini: { name: 'Petits piments farcis', text: 'À l’apéritif, l’un appelle l’autre.' },
    'bagnetto-rosso': { name: 'Bagnetto rosso', text: 'Sauce rouge pour viandes, œufs durs et fromage frais. 190 g.' },
    'succo-mela': { name: 'Jus de pomme', text: 'Bio, uniquement les sucres du fruit.' },
    'succo-mela-mirtilli': { name: 'Jus de pomme et myrtilles', text: 'Bio, uniquement les sucres du fruit.' },
    porto: { name: 'Porto Crasto', text: 'Tawny 10, 40 et 50 ans, Colheita, LBV et Finest Reserve.' },
    olio: { name: 'Huile d’olive vierge extra Quinta do Crasto', text: 'Selection et Premium, du Portugal.' },
    latte: { name: 'Boîtes en métal La Virginia', text: 'Illustrées avec le Monviso et Ostana.' },
    sugo: { name: 'Sauce tomate', text: 'Tomates du potager et basilic.' },
    pesto: { name: 'Pesto de basilic', text: 'Basilic du potager, pilé à la main.' },
    crostata: { name: 'Tarte aux fruits des bois', text: 'Sur commande, à retirer à l’auberge.' },
    patate: { name: 'Pommes de terre du potager', text: 'De saison, en cagettes.' },
    uova: { name: 'Œufs de la basse-cour', text: 'De poules élevées en plein air.' },
  },
};

export const shop = { it, en, fr };
