export const contact = {
  /** Numeri mostrati in formato internazionale: chi scrive dall'estero li copia e chiama senza errori. */
  phone: '+39 0175 259026',
  phoneHref: 'tel:+390175259026',
  mobile: '+39 333 3636303',
  mobileHref: 'tel:+393333636303',
  /** Numero WhatsApp in formato internazionale senza "+". */
  whatsapp: '393333636303',
  email: 'info@lavirginia.it',
  street: 'via Valle Po, 70',
  city: '12036 Revello (CN)',
  address: 'via Valle Po, 70 · 12036 Revello (CN)',
  mapsHref: 'https://www.google.com/maps/dir/?api=1&destination=Agriturismo+la+Virginia,+via+Valle+Po+70,+Revello+CN',
  facebook: 'https://www.facebook.com/agriturismolavirginia',
  youtube: 'https://www.youtube.com/channel/UCi5Nx6TSRJlWVC0ZcOGWEEg',
  /** Lasciare vuoto finché non c'è un profilo: il link compare solo se valorizzato. */
  instagram: '',
};

/**
 * Dati legali mostrati nel footer e nell'informativa privacy.
 * DA COMPLETARE con i dati ufficiali della struttura: i campi vuoti non vengono mostrati,
 * ma CIN e ragione sociale sono obbligatori su ogni annuncio della struttura, sito compreso.
 */
export const legal = {
  /** Ragione sociale del titolare del trattamento (es. "Az. Agr. La Virginia di …"). */
  companyName: 'Società Agricola La Virginia S.S.',
  vat: '03585820040',
  /** Codice Identificativo Nazionale (CIN), formato IT004…. */
  cin: 'IT004180B5X6ELH64N',
  /** Codice identificativo regionale (CIR Piemonte). */
  cir: '004180-AGR-00002',
};

export const hours = {
  checkIn: '14:00',
  checkOut: '11:00',
};

export function whatsappHref(text?: string) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
