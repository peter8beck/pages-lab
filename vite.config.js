import { defineConfig } from 'vite';

export default defineConfig({
  base: '/pages-lab/',
  build: {
    outDir: 'site',
    emptyOutDir: true,
  },
});
