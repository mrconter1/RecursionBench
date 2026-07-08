// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Static output (default). `site` drives canonical links, OG URLs and the sitemap.
export default defineConfig({
  site: 'https://recursionbench.com',
  integrations: [sitemap()],
});