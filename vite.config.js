import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'motion-vendor', test: /node_modules[\\/]framer-motion/ },
            { name: 'gsap-vendor', test: /node_modules[\\/](gsap|@gsap|lenis)/ },
            { name: 'icons-vendor', test: /node_modules[\\/]@phosphor-icons/ },
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom)/ },
          ],
        },
      },
    },
  },
});
