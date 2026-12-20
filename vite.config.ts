import build from '@hono/vite-build/node';
import devServer from '@hono/vite-dev-server';
import { defineConfig } from 'vite';

const entry = 'src/server.tsx';

export default defineConfig({
  plugins: [
    // `vite build`: bundles the Hono app into dist/index.js for Node.
    // public/ is copied into dist/, so static files are served from there
    // (paths are relative to where `npm start` runs: the project root).
    build({ entry, port: 3000, staticRoot: './dist' }),
    // `vite`: serves the Hono app through Vite's dev server, with hot reload.
    devServer({ entry }),
  ],
});
