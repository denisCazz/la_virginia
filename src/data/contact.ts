export const contact = {
  phone: '0175 259026',
  phoneHref: 'tel:+390175259026',
  mobile: '333 3636303',
  mobileHref: 'tel:+393333636303',
  /** Numero WhatsApp in formato internazionale senza "+". */
  whatsapp: '393333636303',
  email: 'info@lavirginia.it',
  address: 'via Valle Po, 70 · 12036 Revello (CN)',
  mapsHref: 'https://www.google.com/maps/dir/?api=1&destination=Agriturismo+la+Virginia,+via+Valle+Po+70,+Revello+CN',
};

export function whatsappHref(text?: string) {
  const base = `https://wa.me/${contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
