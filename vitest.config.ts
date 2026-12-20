import { defineConfig } from 'vitest/config';

// Kept apart from vite.config.ts so tests do not load the Hono dev-server
// and build plugins. Unit tests call app.request() directly; integration
// tests build the app and run the production server.
export default defineConfig({
  test: {
    include: [
      'tests/unit/**/*.test.{ts,tsx}',
      'tests/integration/**/*.test.{ts,tsx}',
    ],
    environment: 'node',
  },
});
