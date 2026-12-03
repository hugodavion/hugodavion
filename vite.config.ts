import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Vite configuration with React 19, Tailwind CSS v4, and chunk splitting for Phaser. */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      output: {
        // Isolate Phaser into its own cacheable bundle chunk.
        manualChunks: {
          phaser: ['phaser'],
        },
      },
    },
  },
});
