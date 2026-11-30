import { defineConfig } from 'vite';

// base './' keeps asset paths relative, so the built site works on
// GitHub Pages, Netlify, Vercel or any sub-folder.
export default defineConfig({
  base: './',
  server: { port: 5173, open: false },
});
