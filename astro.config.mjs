// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexkander.dev',
  integrations: [mdx(), sitemap()],
  // The CSS is small, so inline it: it saves a request before the first paint.
  build: { inlineStylesheets: 'always' },
  redirects: {
    '/uses': '/what-i-use/',
  },
});
