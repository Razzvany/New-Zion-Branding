/**
 * Services — taken from New Zion's company profile and the
 * "Welcome to New Zion Branding" document.
 * `examples` are portfolio project slugs that demonstrate the service.
 * A service with no examples shows a typographic panel instead of an image.
 */
export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  examples: string[];
}

export const services: Service[] = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'Graphic design & visual communication',
    short: 'Logos, flyers, posters, brochures, business profiles and social media designs.',
    description:
      'Design that communicates at a glance. From logos and stationery to flyers, posters and social media, we create graphics with a clear hierarchy, confident colour and typography that carries your message, whether it’s seen on a wall, a desk or a phone screen.',
    includes: [
      'Logo design',
      'Flyers & posters',
      'Banner design',
      'Brochures & business profiles',
      'Letterheads',
      'Certificates & ID cards',
      'Event graphics',
      'Social media designs',
    ],
    examples: ['glt-sunday-service', 'the-cocktail-connect', 'ay-birthday-dinner'],
  },
  {
    id: 'merchandise',
    number: '02',
    title: 'Corporate & merchandise branding',
    short: 'T-shirts, caps, uniforms, mugs, bags, signage and vehicle branding.',
    description:
      'Your brand, worn, carried and seen. We brand T-shirts, caps, uniforms and promotional items, as well as shops, signage and vehicles, so your team, your events and your customers carry a consistent identity wherever they go.',
    includes: [
      'T-shirt & cap branding',
      'Uniforms & corporate apparel',
      'Mugs, pens & bags',
      'Promotional items',
      'Shop branding & signage',
      'Vehicle branding',
    ],
    examples: ['judith-cap-and-tote', 'dtf-apparel-prints'],
  },
  {
    id: 'printing',
    number: '03',
    title: 'Printing & production',
    short: 'Business cards to banners: DTF, flex, large-format and office printing.',
    description:
      'From screen to something you can hold. We print everyday business stationery and office materials, invitation cards, books and calendars, DTF (direct-to-film) transfers for apparel, and flex and large-format banners, with neat, durable finishing.',
    includes: [
      'Business & invitation cards',
      'Books, magazines & calendars',
      'Receipts, invoices & forms',
      'Labels & stickers',
      'DTF (direct-to-film) printing',
      'Flex & large-format banners',
      'General office printing',
    ],
    examples: ['dtf-apparel-prints', 'carlito-chops'],
  },
  {
    id: 'mockups',
    number: '04',
    title: 'Branding & mockup design',
    short: 'See your brand on the product before it’s produced.',
    description:
      'Realistic mockups and brand presentations that show how your identity will look on T-shirts, caps, merchandise and print, so you can approve with confidence before anything goes into production.',
    includes: [
      'Brand identity presentation',
      'T-shirt mockups',
      'Cap mockups',
      'Merchandise mockups',
      'Product branding visualisation',
      'Promotional branding concepts',
    ],
    examples: ['styled-by-t', 'sapphire-cosmetics', 'carlito-chops'],
  },
  {
    id: 'publishing',
    number: '05',
    title: 'Publishing',
    short: 'Book layout, cover design, editing support, printing and binding.',
    description:
      'Helping authors, schools, churches and organisations get their work into print. We handle book layout and cover design, offer editing support, and take the finished book through printing and binding, with assistance through the publishing process.',
    includes: [
      'Book layout',
      'Cover design',
      'Editing support',
      'Printing & binding',
      'Publishing assistance',
    ],
    examples: [],
  },
  {
    id: 'corporate-events',
    number: '06',
    title: 'Corporate & event branding',
    short: 'Conference materials, backdrops, roll-up banners, plaques and souvenirs.',
    description:
      'Everything an event or corporate occasion needs to look like one brand. We produce conference materials, backdrops and roll-up banners, award plaques, souvenirs, event tags, jotters and branded packages.',
    includes: [
      'Conference materials',
      'Backdrops',
      'Roll-up banners',
      'Award plaques',
      'Souvenirs & event tags',
      'Jotters & branded packages',
    ],
    examples: [],
  },
];

export const approach = [
  'Creative design',
  'Modern branding ideas',
  'Quality finishing',
  'Timely delivery',
  'Attention to detail',
  'Customer satisfaction',
];

export const audiences = [
  'Small & medium-sized businesses',
  'Corporate organisations',
  'Entrepreneurs & startups',
  'Churches & religious organisations',
  'Schools & educational institutions',
  'NGOs',
  'Government offices',
  'Event organisers',
  'Authors',
  'Individuals & personal brands',
  'Established brands',
];

export const process = [
  {
    title: 'Idea',
    text: 'We start with your vision: who you are, who you want to reach and what the design must say.',
  },
  {
    title: 'Design',
    text: 'We explore layout, colour and type, building a visual identity that feels unmistakably yours.',
  },
  {
    title: 'Visualise',
    text: 'You see it before it’s made, through proofs and mockups on T-shirts, caps, banners and print.',
  },
  {
    title: 'Produce',
    text: 'We take it into production with DTF, flex and large-format printing and finished branded materials.',
  },
];
