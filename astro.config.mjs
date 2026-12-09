// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site';

// Defaults to `site.url` in src/config/site.ts; SITE_URL env can still override it per environment.
const SITE_URL = process.env.SITE_URL || site.url;

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  // Strict CSP (no inline styles/scripts): always emit external, hashed assets.
  build: { format: 'file', inlineStylesheets: 'never' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 },
  },
});
