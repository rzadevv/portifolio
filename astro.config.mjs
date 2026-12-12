// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync } from 'node:fs';

const hasNotes = readdirSync('src/content/notes').some((f) => f.endsWith('.md'));

export default defineConfig({
  // Canonical URLs, the sitemap and OG tags use this.
  site: 'https://rzamirzayev.com',
  integrations: [sitemap({ filter: (page) => hasNotes || !page.endsWith('/notes/') })],
  // Code blocks: both themes are emitted as CSS variables and picked in global.css.
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false } },
  // The whole stylesheet is a few KB: inlining it saves a render-blocking request.
  build: { inlineStylesheets: 'always' },
});
