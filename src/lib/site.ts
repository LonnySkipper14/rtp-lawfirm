// Data kontak & identitas firma. Diedit lewat CMS (/admin) → src/content/settings/site.json
import data from '../content/settings/site.json';

export const site = data;

export const waLink = (text?: string) =>
  `https://wa.me/${data.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : '');
