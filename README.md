# New Zion Branding & Publishing — website

Corporate portfolio website built with [Astro](https://astro.build) (static output, no client framework).

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve the built site
```

Canonical URLs and the sitemap use `https://new-zion-branding.vercel.app`. If the site moves to its own domain, build
with that address and update the `Sitemap` line in `public/robots.txt`:

```bash
SITE_URL=https://www.your-domain.com npm run build
```

`dist/` can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, cPanel, etc.).

### Vercel

The repo includes `vercel.json` (build settings, trailing-slash URLs, long-term caching for `/_astro/` assets).
Import the GitHub repo at vercel.com/new. On its own domain, also set the environment variable `SITE_URL` to that address. Every push to `main` then redeploys automatically.

## Before launch — fill these in

Address and phone numbers come from New Zion's own DTF advert. Email, WhatsApp, social accounts and the domain
were not in the materials. Edit **`src/data/site.ts`**:

| Field | Effect |
| --- | --- |
| `contact.email`, `phones`, `whatsapp`, `address`, `hours` | Appear on the Contact page, footer and structured data as soon as they're set. Empty = hidden. |
| `socials` | Social links in the footer and Contact page. |
| `formEndpoint` | Optional form backend (Formspree, Basin, Getform…). Without it, the enquiry form opens the visitor's email app addressed to `contact.email`. Until either is set, the Contact page shows a "call us" panel instead of the form. |

## Where things live

```
src/
  data/
    site.ts        company details, navigation
    projects.ts    portfolio projects (copy, categories, images)
    services.ts    services, approach, audiences, process
  assets/work/     web-ready masters of the portfolio artwork
  styles/global.css  design tokens + shared components (buttons, chips, forms…)
  components/      Header, Footer, Logo, ProjectCard, ContactCta, Icon
  layouts/Base.astro  SEO meta, Open Graph, page transitions, scroll reveals
  pages/           /, /work/, /work/[slug]/, /services/, /about/, /contact/, 404
```

### Add a project

1. Export the artwork as JPG (long side ≤ 2400px) into `src/assets/work/`.
2. Import it at the top of `src/data/projects.ts` and add a project object to the `projects` array.
   `tone` is a soft background colour taken from the artwork's own palette.
3. A project page at `/work/<slug>/` is generated automatically. Responsive AVIF/WebP images are generated at build time.

### Show work for a service

Each service lists project slugs in `examples` (`src/data/services.ts`); the first one supplies its image.
A service with no examples shows a typographic panel instead.

## Design system

- **Colour:** Deep purple `#32105B`, purple `#481B78`, light purple `#A987D8`, soft lavender `#F3EDFA`, white, near-black `#17141B`.
- **Type:** Plus Jakarta Sans (variable, self-hosted).
- **Logo:** `src/components/Logo.astro` and `public/favicon.svg`, New Zion's mark redrawn as SVG from the DTF advert
  (`#66006A` block, `#CC85EA` band). If you have the original vector logo, paste its paths in for an exact match.
- Tokens for spacing, radius, shadow and motion are CSS custom properties at the top of `src/styles/global.css`.

## Note on Astro version

The site uses Astro 5. Astro 7's native compiler requires a newer CPU instruction set (AVX2) than the development
machine has, so Astro 5 keeps local builds working everywhere.
