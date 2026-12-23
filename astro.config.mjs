// Astro config. The site builds to plain static files in /dist (no server needed).
// Your live domain is set in src/data/content.ts → site.url (used for canonical/OG/schema tags).
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
});
