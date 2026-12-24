// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL (e.g. https://www.newzion.com) when building for production
// to enable canonical URLs and sitemap.xml.
const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
  image: {
    responsiveStyles: false,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    define: {
      'import.meta.env.SITE_URL': JSON.stringify(site ?? ''),
    },
  },
});
