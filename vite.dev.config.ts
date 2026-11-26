import { defineConfig } from 'vite';

// Server di sviluppo con Home Assistant finto (dev/index.html)
export default defineConfig({
  root: 'dev',
  server: { host: true, port: 5173 },
});
