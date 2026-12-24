/**
 * Site-wide settings and company details.
 *
 * Address and phone numbers are taken from New Zion's own DTF advert.
 * Email, WhatsApp, social accounts and domain were not in the materials:
 * fill them in below. Each appears on the site automatically once set,
 * and stays hidden while empty.
 */

export interface SocialLink {
  label: string; // e.g. 'Instagram'
  href: string; // full URL
  handle?: string; // e.g. '@newzion'
}

export const site = {
  name: 'New Zion Branding & Publishing',
  shortName: 'New Zion',
  tagline: 'Branding & Publishing',
  positioning: 'A creative branding and publishing company turning ideas into impactful visual identities and branded experiences.',
  description:
    'New Zion Branding & Publishing is a professional printing, branding and publishing company. From logos, flyers and banners to books, branded shirts, signage and DTF printing, we help businesses, schools, churches and organisations stand out with quality design and excellent finishing.',

  /** Public URL of the site, e.g. 'https://www.newzion.com'. Enables canonical URLs and the sitemap. */
  url: import.meta.env.SITE_URL ?? '',

  contact: {
    email: 'ghajigab@gmail.com',
    phones: ['0816 696 6366', '0705 155 4529'],
    whatsapp: '', // international digits only, e.g. '2348000000000'
    address: 'Beside NIPOST Office, Jalingo, Taraba State',
    hours: '', // e.g. 'Mon – Sat, 9am – 6pm'
  },

  socials: [] as SocialLink[],

  /**
   * Optional form backend (e.g. a Formspree / Basin / Getform endpoint).
   * When empty, the enquiry form opens the visitor's email app with the
   * message pre-filled and addressed to `contact.email`.
   */
  formEndpoint: 'https://formspree.io/f/xjyrpdyo',
};

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const hasDirectContact = () =>
  Boolean(site.contact.email || site.contact.phones.length || site.contact.whatsapp || site.contact.address);

/** tel: link for a displayed Nigerian number, e.g. '0816 696 6366' → 'tel:+2348166966366'. */
export const telHref = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? `+234${digits.slice(1)}` : digits}`;
};
