import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    open: false
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        blok1: resolve(import.meta.dirname, 'blok-1/codecart-badge/index.html'),
        blok2: resolve(import.meta.dirname, 'blok-2/codecart-catalog/index.html'),
        blok3: resolve(import.meta.dirname, 'blok-3/codecart-ts-cart/index.html'),
        blok4: resolve(import.meta.dirname, 'blok-4/codecart-checkout/index.html')
      }
    }
  }
});
