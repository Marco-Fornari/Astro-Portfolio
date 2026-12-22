import { defineConfig } from 'astro/config';

// Static output — Netlify serves the built files from dist/ with no adapter needed.
export default defineConfig({
  site: 'https://marcofornari.com', // dominio di produzione (una riga da cambiare se passi a un dominio custom)
  output: 'static',
  build: {
    // keeps a clean /about-style URL structure if you add pages later
    format: 'directory',
  },
  compressHTML: true,
  vite: {
    build: {
      // mantiene prefissi e media query leggibili anche dai Safari meno recenti:
      // senza, il build toglie -webkit-backdrop-filter
      cssTarget: ['chrome105', 'firefox121', 'safari15.4'],
    },
  },
});
