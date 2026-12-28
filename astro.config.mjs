// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address, used for canonical URLs and the sitemap. If the site moves to its own
// domain, set SITE_URL (e.g. https://www.newzion.com) and update public/robots.txt.
const site = process.env.SITE_URL || 'https://new-zion-branding.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    responsiveStyles: false,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    define: {
      'import.meta.env.SITE_URL': JSON.stringify(site),
    },
  },
});
