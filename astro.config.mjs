// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arpitastudio.com',
  // Emit /privacy-policy/index.html so URLs stay the same as the old static site.
  build: { format: 'directory' },
});
