import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.PAGES_SITE || 'https://anishka.work',
  base: process.env.PAGES_BASE || '/',
  output: 'static',
  build: {
    format: 'directory'
  }
});
