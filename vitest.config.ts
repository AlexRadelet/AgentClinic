import { defineConfig } from 'vitest/config';

// Kept apart from vite.config.ts so tests do not load the Hono dev-server
// and build plugins. Route tests call app.request() directly.
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    environment: 'node',
  },
});
