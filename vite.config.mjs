import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 11111 },
  preview: { port: 11111 },
  // same folder Create React App used, so the host's publish setting still applies
  build: { outDir: 'build' }
});
