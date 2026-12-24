import type { ImageMetadata } from 'astro';

import sapphireGele from '../assets/work/sapphire-banner-gele.jpg';
import sapphireGlow from '../assets/work/sapphire-banner-glow.jpg';
import carlitoFlex from '../assets/work/carlito-chops-flex.jpg';
import carlitoFlier from '../assets/work/carlito-chops-flier.jpg';
import ayDinner from '../assets/work/ay-birthday-dinner.jpg';
import judeKepari from '../assets/work/jude-kepari-wedding.jpg';
import gltSunday from '../assets/work/glt-sunday-service.jpg';
import onwurahBirthday from '../assets/work/onwurah-dickson-birthday.jpg';
import styledByT from '../assets/work/styled-by-t-flyer.jpg';
import cocktailConnect from '../assets/work/cocktail-connect-meet-greet.jpg';
import jaypeeFlyer from '../assets/work/jaypee-graphics-flyer.jpg';
import judithCapTote from '../assets/work/judith-cap-tote.jpg';
import kozyHoodie from '../assets/work/dtf-kozy-hoodie.jpg';
import neverLookBack from '../assets/work/dtf-never-look-back-tee.jpg';
import printerTee from '../assets/work/dtf-printer-tee.jpg';
import merchCollection from '../assets/work/dtf-merch-collection.jpg';
import newZionAdvert from '../assets/work/new-zion-dtf-advert.jpg';

/* ---------- Categories ---------- */

export const categories = {
  flyers: 'Flyers & Posters',
  banners: 'Banners & Flex',
  events: 'Event Graphics',
  social: 'Social Media',
  merch: 'Merchandise & DTF',
  brand: 'Brand Promotion',
} as const;

export type CategoryId = keyof typeof categories;

/* ---------- Projects ---------- */

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  /** One-line summary used on cards and in meta descriptions. */
  summary: string;
  /** Longer write-up for the project page. */
  body: string[];
  categories: CategoryId[];
  deliverables: string[];
  location?: string;
  /** Soft background taken from the artwork's own palette — gives each project its own identity. */
  tone: string;
  /** True when the tone is dark. */
  toneDark?: boolean;
  cover: ProjectImage;
  images: ProjectImage[];
}

const sapphire: Project = {
  slug: 'sapphire-cosmetics',
  title: 'Sapphire Cosmetics',
  client: 'Sapphire Cosmetics',
  summary: 'A regal campaign banner set for a beauty brand — “Royalty through beauty.”',
  body: [
    'Two wide campaign banners for Sapphire Cosmetics, built around the brand’s own line: “Royalty through beauty.” A saturated yellow field lets the makeup looks and gele headwraps carry the story, while the violet drop mark and wordmark sit calmly at the centre.',
    'One composition leads with a single hero portrait, echoed as a soft ghost image, with product shots and a three-model strip in support. The second pairs two close-up portraits for a cleaner, poster-like read. Together they form one consistent campaign set.',
  ],
  categories: ['brand', 'banners'],
  deliverables: ['Campaign banners', 'Art direction', 'Photo compositing'],
  tone: '#fbf3c7',
  cover: {
    src: sapphireGele,
    alt: 'Sapphire Cosmetics banner: a model in a burnt-orange gele with glam makeup on a yellow background, the violet Sapphire logo, product shots and three more models.',
    caption: 'Campaign banner — hero portrait',
  },
  images: [
    {
      src: sapphireGele,
      alt: 'Sapphire Cosmetics banner with a model in a burnt-orange gele, product palettes and brushes, and a strip of three models in coloured geles.',
      caption: 'Campaign banner — hero portrait',
    },
    {
      src: sapphireGlow,
      alt: 'Sapphire Cosmetics banner pairing two close-up portraits with face gems on a golden-yellow background, with the brand logo in the centre.',
      caption: 'Campaign banner — dual portrait',
    },
  ],
};

const carlito: Project = {
  slug: 'carlito-chops',
  title: 'Carlito Chops',
  client: 'Carlito Chops',
  summary: 'A flex banner and flier that sells the menu at a glance.',
  body: [
    'A flex banner and matching flier for Carlito Chops, a food business at Nurses House, Jalingo. The menu is long — shawarma, samosa, spring rolls, burgers, doughnuts, pizza, meat pie and more — so the layout does the work.',
    'A bold chef-hat wordmark anchors a deep green field. A photo grid shows the food before anyone reads a word, and opening hours, free delivery and contact details sit in clear, high-contrast bands. The same system scales from a street-facing banner down to a handheld flier.',
  ],
  categories: ['banners', 'flyers'],
  deliverables: ['Flex banner', 'Flier', 'Print mockup'],
  location: 'Jalingo, Taraba State',
  tone: '#e7f2d5',
  cover: {
    src: carlitoFlier,
    alt: 'Carlito Chops fliers shown as stacked printed cards: green and yellow design with a chef-hat logo, menu list and a grid of food photos.',
    caption: 'Flier — print mockup',
  },
  images: [
    {
      src: carlitoFlex,
      alt: 'Carlito Chops flex banner with a chef-hat wordmark on green, a list of products, opening times and a grid of food photography.',
      caption: 'Flex banner',
    },
    {
      src: carlitoFlier,
      alt: 'Carlito Chops fliers presented as stacked printed cards.',
      caption: 'Flier — print mockup',
    },
  ],
};

const ay: Project = {
  slug: 'ay-birthday-dinner',
  title: 'AY Birthday Dinner',
  client: 'Private client',
  summary: 'A cinematic rooftop dinner invite. Dress code: dress to kill.',
  body: [
    'An invitation for AY’s birthday dinner on a rooftop at De Krockz Luxury. The mood is cinematic: warm, blurred lights, a glass of red and a bottle in soft focus, with “Birthday” set in weathered capitals and “Dinner” scrawled through it in a bright orange script.',
    'Details are kept to the essentials — date, time and venue — and the dress code, #DRESSTOKILL, closes the composition at the base.',
  ],
  categories: ['events', 'social'],
  deliverables: ['Digital invitation'],
  tone: '#2a1518',
  toneDark: true,
  cover: {
    src: ayDinner,
    alt: 'AY Birthday Dinner invitation: weathered “Birthday” lettering with orange “Dinner” script over a glass of red wine, with a De Krockz Luxury badge.',
    caption: 'Invitation',
  },
  images: [
    {
      src: ayDinner,
      alt: 'AY Birthday Dinner invitation with warm blurred lights, a wine glass and bottle, the date 12 May at 4pm, and #DRESSTOKILL.',
      caption: 'Invitation',
    },
  ],
};

const judeKepariProject: Project = {
  slug: 'jude-kepari-wedding',
  title: 'Jude & Kepari',
  client: 'Private client',
  summary: 'A warm, gold-lettered wedding invitation: “Be Our Guest.”',
  body: [
    'A wedding invitation for Jude and Kepari, built around their portrait against warm wood panelling. “Be Our Guest” opens in a bright gold script, and the couple’s names are set in large gold serif lettering with a ribbon badge holding the date: 30th March, 2026.',
    'The details follow in a clear order: the venue, C.R.C-N No 1 Jalingo, at 10am, then the reception at Jolly Nyame Stadium. The venue band picks up the day’s colours, army green and gold, so the design speaks the same language as the celebration. The artwork was prepared at full print resolution.',
  ],
  categories: ['events', 'flyers'],
  deliverables: ['Wedding invitation', 'Print-ready artwork'],
  location: 'Jalingo, Taraba State',
  tone: '#f3e5d8',
  cover: {
    src: judeKepari,
    alt: 'Jude weds Kepari wedding invitation: the couple in traditional attire against wood panels, gold lettering, a ribbon date badge for 30th March 2026 and venue details.',
    caption: 'Wedding invitation',
  },
  images: [
    {
      src: judeKepari,
      alt: 'Jude weds Kepari wedding invitation with “Be Our Guest” in gold script, the couple’s portrait, the date, venue, reception and colours of the day.',
      caption: 'Wedding invitation',
    },
  ],
};

const gltProject: Project = {
  slug: 'glt-sunday-service',
  title: 'God’s Love Tabernacle',
  client: 'God’s Love Tabernacle International Church, Abuja',
  summary: 'A Sunday Service flyer with the energy of worship.',
  body: [
    'A Sunday Service flyer for God’s Love Tabernacle International Church in Abuja. Deep teal and burnt orange frame worship photography, softened into the background, while “SUNDAY SERVICE” is set in bold capitals with a bright cyan second line.',
    'A flowing script, “this sunday”, leads into the practical details: two service times, the full auditorium address and a date card that stands on its own. The church’s monogram and social handle anchor the top and bottom.',
  ],
  categories: ['events', 'social'],
  deliverables: ['Church service flyer', 'Social media graphic'],
  location: 'Abuja',
  tone: '#dcebea',
  cover: {
    src: gltSunday,
    alt: 'God’s Love Tabernacle Sunday Service flyer in deep teal and orange with worship photography, service times and a date card.',
    caption: 'Sunday Service flyer',
  },
  images: [
    {
      src: gltSunday,
      alt: 'Sunday Service flyer for God’s Love Tabernacle International Church, Abuja, with first and second service times, address and the date 10th August 2025.',
      caption: 'Sunday Service flyer',
    },
  ],
};

const styledByTProject: Project = {
  slug: 'styled-by-t',
  title: 'Styled by T',
  client: 'Styled by T',
  summary: 'A fashion flyer for a unisex wear brand, shown mid-design.',
  body: [
    'A promotional flyer for Styled by T, a brand that deals in unisex wears. A mannequin wearing a graphic tee leads the composition on a cool teal background, alongside product shots with S to XL size guides, the brand’s monogram, its social handle and a delivery note.',
    'This photograph shows the flyer on screen during design, with guides, layers and the full working file open: a look at the care behind the finished piece.',
  ],
  categories: ['flyers', 'brand'],
  deliverables: ['Promotional flyer', 'Apparel mockups', 'Size guide layout'],
  tone: '#d9efec',
  cover: {
    src: styledByT,
    alt: 'Styled by T fashion flyer open in a design application on a laptop screen: teal layout with a mannequin in a graphic tee and size guides.',
    caption: 'Flyer in progress',
  },
  images: [
    {
      src: styledByT,
      alt: 'The Styled by T flyer on a laptop screen with design guides and layers visible: mannequin in a “Money Maker” tee, product shots and size charts.',
      caption: 'Flyer in progress, on screen',
    },
  ],
};

const judithProject: Project = {
  slug: 'judith-cap-and-tote',
  title: 'Judith cap & tote',
  client: 'Private client',
  summary: 'A personalised cap and tote bag set, branded with a name.',
  body: [
    'A personalised cap and tote bag for Judith. Both are black, with her name set in a flowing white script, so the pair reads as one set.',
    'The tote adds playful colour around the name: a pink bow, butterflies, hearts, a flower and a lollipop. It’s a simple idea, executed cleanly, and it shows how a name or logo can become something you wear and carry every day.',
  ],
  categories: ['merch'],
  deliverables: ['Cap branding', 'Tote bag branding'],
  tone: '#ece7f2',
  cover: {
    src: judithCapTote,
    alt: 'A black cap and a black tote bag, both branded with the name Judith in white script; the tote also has a pink bow, butterflies and hearts.',
    caption: 'Custom cap & tote bag',
  },
  images: [
    {
      src: judithCapTote,
      alt: 'Personalised black cap and tote bag with “Judith” in white script and colourful motifs.',
      caption: 'Custom cap & tote bag',
    },
  ],
};

const onwurahProject: Project = {
  slug: 'onwurah-dickson-birthday',
  title: 'Onwurah Dickson',
  client: 'Private client',
  summary: 'A gold and chocolate birthday tribute, made for sharing.',
  body: [
    'A birthday graphic for Onwurah Dickson. A golden backdrop, falling confetti and a deep chocolate-brown panel carry a warm birthday prayer, a list of personal tributes and the date, 4th June.',
    'The name closes the design in an elegant script paired with clean capitals, finished with “Live long and prosper”. A vintage hourglass adds a quiet note about the passing of years.',
  ],
  categories: ['social', 'events'],
  deliverables: ['Birthday graphic', 'Social media post'],
  tone: '#f6e9c8',
  cover: {
    src: onwurahBirthday,
    alt: 'Happy Birthday graphic for Onwurah Dickson in gold and chocolate brown with his portrait, confetti, an hourglass and a birthday message.',
    caption: 'Birthday graphic',
  },
  images: [
    {
      src: onwurahBirthday,
      alt: 'Happy Birthday Onwurah Dickson graphic with a portrait, a birthday prayer, the date 4th June and “Live long and prosper”.',
      caption: 'Birthday graphic',
    },
  ],
};

const dtfProject: Project = {
  slug: 'dtf-apparel-prints',
  title: 'DTF apparel prints',
  client: 'Various',
  summary: 'Full-colour DTF prints on hoodies, tees, caps and bags.',
  body: [
    'DTF (direct-to-film) printing transfers full-colour artwork onto fabric with sharp detail and bold colour. It suits everything from a single personalised piece to a run of branded apparel.',
    'These pieces show the range: a red hoodie with puffy white “KOZY” lettering, a sand tee with an illustrated “Never Look Back” back print, a black graphic tee shown beside a DTF printer and powder shaker, and a collection of printed caps, hoodies, tees and tote bags.',
  ],
  categories: ['merch'],
  deliverables: ['DTF printing', 'Apparel branding', 'Merchandise'],
  tone: '#efeaf3',
  cover: {
    src: kozyHoodie,
    alt: 'Red hoodie with large white “KOZY” lettering printed on the front.',
    caption: 'Hoodie print',
  },
  images: [
    { src: kozyHoodie, alt: 'Red hoodie with large white “KOZY” lettering printed on the front.', caption: 'Hoodie print' },
    {
      src: neverLookBack,
      alt: 'Sand-coloured tee with a “Never Look Back” back print: bold black type, flaming smiley faces and an orange skeleton on a skateboard.',
      caption: 'T-shirt back print',
    },
    {
      src: printerTee,
      alt: 'A DTF printer and powder shaker unit beside a black tee with a racing-car graphic print.',
      caption: 'DTF printer and finished tee',
    },
    {
      src: merchCollection,
      alt: 'A collection of cream caps, tote bags, a hoodie, a tee and a bottle, each with colourful printed graphics.',
      caption: 'Merchandise collection',
    },
  ],
};

const cocktailProject: Project = {
  slug: 'the-cocktail-connect',
  title: 'The Cocktail Connect',
  client: 'The Cocktail Connect',
  summary: 'A Meet & Greet event flyer with a fresh, punchy mix.',
  body: [
    'An event flyer for The Cocktail Connect’s Meet & Greet. Oversized, slanted “MEET & GREET” lettering sits above a tall cocktail glass with mint, orange and strawberry, all on a clean white background that keeps the colours crisp.',
    'The right-hand column handles the details in order: date, doors-open time, ticket price and where to buy, venue, after-party and dress code, with enquiry numbers at the base.',
  ],
  categories: ['events', 'flyers'],
  deliverables: ['Event flyer', 'Social media graphic'],
  tone: '#f7e9e4',
  cover: {
    src: cocktailConnect,
    alt: 'The Cocktail Connect Meet & Greet flyer with bold slanted lettering, a cocktail glass with mint and fruit, and event details.',
    caption: 'Event flyer',
  },
  images: [
    {
      src: cocktailConnect,
      alt: 'Meet & Greet flyer for The Cocktail Connect with date, doors-open time, ticket price, venue and dress code.',
      caption: 'Event flyer',
    },
  ],
};

const jaypeeProject: Project = {
  slug: 'jaypee-graphics',
  title: 'Jaypee Graphics',
  client: 'Jaypee Graphics, our own designer brand',
  summary: 'A self-promotion flyer for Jaypee Graphics, our own designer brand.',
  body: [
    'Jaypee Graphics is New Zion’s own designer brand, and this flyer is its calling card. It asks a simple question: “Need a Grafix Designer?” Heavy black display type is split across lines for impact, with a hand-drawn arrow and a stack of colour swatches (cyan, green, yellow and blue) that signal what the service is about.',
    'A smiling portrait adds warmth, and the service list, from logo design to print-ready designs, sits neatly in the corner above bright contact chips and a final “Contact us today”.',
  ],
  categories: ['brand', 'flyers'],
  deliverables: ['Self-promotion flyer', 'Social media graphic'],
  tone: '#dfeaf7',
  cover: {
    src: jaypeeFlyer,
    alt: '“Need a Grafix Designer?” promotional flyer with heavy black type, a stack of colour swatches and a smiling woman.',
    caption: 'Promotional flyer',
  },
  images: [
    {
      src: jaypeeFlyer,
      alt: 'Jaypee Graphics promotional flyer with headline, colour swatches, portrait, list of design services and contact details.',
      caption: 'Promotional flyer',
    },
  ],
};

const newZionDtfProject: Project = {
  slug: 'new-zion-dtf-campaign',
  title: 'Quality DTF prints',
  client: 'New Zion Branding & Publishing',
  summary: 'Our own advert for DTF printing and merchandise branding.',
  body: [
    'New Zion’s own advert for its DTF printing service. “Quality DTF prints available” sits in a deep purple panel under the New Zion logo, surrounded by examples of the work in a grid of rounded frames: the Judith cap and tote, printed hoodies and tees, branded caps and a DTF printer.',
    'Magenta, purple and yellow keep the layout lively, and the contact strip at the base gives the address and phone numbers clearly.',
  ],
  categories: ['brand', 'merch'],
  deliverables: ['Promotional advert', 'Social media graphic'],
  location: 'Jalingo, Taraba State',
  tone: '#f4e1f2',
  cover: {
    src: newZionAdvert,
    alt: 'New Zion Branding & Publishing advert: “Quality DTF prints available” with a grid of printed hoodies, tees, caps and a DTF printer.',
    caption: 'DTF advert',
  },
  images: [
    {
      src: newZionAdvert,
      alt: 'New Zion DTF advert with the New Zion logo, “Quality DTF prints available”, examples of printed apparel and caps, and contact details.',
      caption: 'DTF advert',
    },
  ],
};

// Former order kept: Sapphire and Carlito first, AY last; new work fills the places of the removed projects.
export const projects: Project[] = [
  sapphire,
  carlito,
  judeKepariProject,
  gltProject,
  styledByTProject,
  judithProject,
  onwurahProject,
  dtfProject,
  cocktailProject,
  jaypeeProject,
  newZionDtfProject,
  ay,
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Names of the organisations and brands New Zion has designed for (private individuals and own brands excluded). */
export const clientNames = ['Sapphire Cosmetics', 'Carlito Chops', 'God’s Love Tabernacle', 'Styled by T', 'The Cocktail Connect'];
