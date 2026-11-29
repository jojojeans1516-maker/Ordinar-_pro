import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' permet d'ouvrir le build depuis n'importe quel dossier
// (utile plus tard pour empaqueter l'application en Android).
export default defineConfig({
  base: './',
  plugins: [react()],
});
