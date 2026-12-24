/**
 * Services — taken from New Zion's company profile.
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
    short: 'Flyers, posters, banners, social media and event graphics.',
    description:
      'Design that communicates at a glance. We create promotional and event graphics with a clear hierarchy, confident colour and typography that carries your message, whether it’s seen on a wall, a street or a phone screen.',
    includes: [
      'Flyer design',
      'Poster design',
      'Banner design',
      'Promotional graphics',
      'Event graphics',
      'Social media designs',
      'Business & promotional materials',
    ],
    examples: ['glt-sunday-service', 'the-cocktail-connect', 'ay-birthday-dinner'],
  },
  {
    id: 'merchandise',
    number: '02',
    title: 'Corporate & merchandise branding',
    short: 'T-shirts, caps, apparel and branded promotional products.',
    description:
      'Your brand, worn and carried. We brand T-shirts, caps, corporate apparel and promotional products, so your team, your events and your customers carry a consistent identity wherever they go.',
    includes: [
      'T-shirt branding',
      'Custom cap branding',
      'Branded merchandise',
      'Corporate apparel branding',
      'Custom promotional products',
      'Merchandise visualisation',
    ],
    examples: ['judith-cap-and-tote', 'dtf-apparel-prints'],
  },
  {
    id: 'printing',
    number: '03',
    title: 'Printing & production',
    short: 'DTF, flex and large-format printing for apparel, banners and promotion.',
    description:
      'From screen to something you can hold. We take designs into physical production with DTF (direct-to-film) printing for apparel, flex and large-format printing for banners and signage, and branded print materials for promotion.',
    includes: [
      'DTF (direct-to-film) printing',
      'Flex printing',
      'Large-format printing',
      'Custom apparel printing',
      'Promotional & branded print materials',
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
    short: 'Taking ideas from design all the way into print.',
    description:
      'Publishing is where design becomes something people can hold and share. We prepare and produce finished print, including fliers, handbills, banners and invitations, with artwork set up correctly for its final size and medium.',
    includes: ['Print-ready artwork', 'Fliers & handbills', 'Banners & signage', 'Invitations'],
    examples: ['jude-kepari-wedding', 'carlito-chops'],
  },
];

export const approach = [
  'Creative thinking',
  'Professional graphic design',
  'Consistent visual identity',
  'Quality printing and production',
  'Attention to detail',
  'Client-focused solutions',
];

export const audiences = [
  'Small & medium-sized businesses',
  'Corporate organisations',
  'Entrepreneurs & startups',
  'Churches & religious organisations',
  'Schools & educational institutions',
  'Event organisers',
  'Individuals',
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
