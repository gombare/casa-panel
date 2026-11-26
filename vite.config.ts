import { defineConfig } from 'vite';

// Build di produzione: un unico modulo ES da copiare in /config/www/casa-panel/
export default defineConfig({
  build: {
    target: 'es2021',
    minify: 'esbuild',
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: 'src/casa-panel.ts',
      formats: ['es'],
      fileName: () => 'casa-panel.js',
    },
  },
});
