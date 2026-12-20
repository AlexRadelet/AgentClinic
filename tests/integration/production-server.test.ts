// Covers specs/2026-12-20-phase-0-foundation/validation.md, item P0-4.3:
// the production build serves the page and the files from public/.
//
// Unlike the unit tests, this suite runs the real thing: it builds the app
// with Vite, starts `node dist/index.js` (what `npm start` runs), and talks
// to it over HTTP.
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import app from '../../src/server';

const root = resolve(fileURLToPath(import.meta.url), '../../..');
// Fixed by the `port` option of the build plugin in vite.config.ts.
const baseUrl = 'http://localhost:3000';

let server: ChildProcess | undefined;

async function waitForServer(timeoutMs = 10_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    try {
      await fetch(baseUrl);
      return;
    } catch (error) {
      if (Date.now() > deadline) {
        throw new Error(`Production server did not start on ${baseUrl}`, {
          cause: error,
        });
      }
      await new Promise((done) => setTimeout(done, 100));
    }
  }
}

beforeAll(async () => {
  // Refuse to run against a server that is already there (for example a
  // leftover `npm start`): the results would not describe this build.
  const alreadyUp = await fetch(baseUrl).then(
    () => true,
    () => false,
  );
  if (alreadyUp) {
    throw new Error(`Port 3000 is already in use. Stop the process on it.`);
  }

  await build({ root, logLevel: 'error' });

  // Same command as `npm start`, run from the project root like npm does.
  server = spawn(process.execPath, ['dist/index.js'], {
    cwd: root,
    stdio: 'ignore',
  });
  await waitForServer();
}, 60_000);

afterAll(() => {
  server?.kill();
});

describe('production server (npm run build && npm start)', () => {
  it('[P0-4.3] the build writes the server and copies public/', () => {
    for (const file of [
      'index.js',
      'style.css',
      'fonts/JetBrainsSans-Regular.woff2',
      'fonts/JetBrainsMono-Regular.woff2',
    ]) {
      expect(existsSync(join(root, 'dist', file)), file).toBe(true);
    }
  });

  it('[P0-4.3] serves the same home page as the app', async () => {
    const res = await fetch(`${baseUrl}/`);

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toMatch(/^text\/html/);
    expect(await res.text()).toBe(await (await app.request('/')).text());
  });

  it('[P0-4.3] serves the stylesheet', async () => {
    const res = await fetch(`${baseUrl}/style.css`);

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toMatch(/^text\/css/);
    expect(await res.text()).toContain('@font-face');
  });

  it.each(['JetBrainsSans-Regular.woff2', 'JetBrainsMono-Regular.woff2'])(
    '[P0-4.3] serves the font %s',
    async (font) => {
      const res = await fetch(`${baseUrl}/fonts/${font}`);

      expect(res.status).toBe(200);
      expect(res.headers.get('content-type')).toBe('font/woff2');
      expect((await res.arrayBuffer()).byteLength).toBeGreaterThan(0);
    },
  );

  it('[P0-4.3] answers 404 for an unknown path', async () => {
    expect((await fetch(`${baseUrl}/no-such-page`)).status).toBe(404);
  });
});
