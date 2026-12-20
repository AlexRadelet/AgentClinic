// Covers specs/2026-12-20-phase-0-foundation/validation.md, section 2.
// Each test name starts with the ID of the validation item it checks.
import { describe, expect, it } from 'vitest';
import app from '../../src/server';

const getHome = () => app.request('/');

describe('GET /', () => {
  it('[P0-2.1] responds with status 200', async () => {
    expect((await getHome()).status).toBe(200);
  });

  it('[P0-2.2] responds with an HTML content type', async () => {
    expect((await getHome()).headers.get('content-type')).toMatch(
      /^text\/html/,
    );
  });

  it('[P0-2.3] says that AgentClinic is open', async () => {
    expect(await (await getHome()).text()).toContain('AgentClinic is open');
  });

  it('[P0-2.4] renders a complete, semantic HTML document', async () => {
    const body = await (await getHome()).text();

    expect(body).toMatch(/^<!doctype html>/i);
    expect(body).toContain('<html lang="en">');
    expect(body).toMatch(/<title>[^<]*AgentClinic[^<]*<\/title>/);
    expect(body).toMatch(/<main>[\s\S]*<\/main>/);
  });

  it('[P0-2.5] works without JavaScript: the page has no script', async () => {
    expect(await (await getHome()).text()).not.toMatch(/<script/i);
  });

  it('[P0-2.6] links the stylesheet that public/ provides', async () => {
    expect(await (await getHome()).text()).toContain(
      '<link rel="stylesheet" href="/style.css"/>',
    );
  });
});
