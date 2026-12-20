import { describe, expect, it } from 'vitest';
import app from '../../src/server';

describe('GET /', () => {
  it('responds with 200 and an HTML page', async () => {
    const res = await app.request('/');

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toMatch(/^text\/html/);
  });

  it('says that AgentClinic is open', async () => {
    const body = await (await app.request('/')).text();

    expect(body).toContain('AgentClinic is open');
  });

  it('renders a complete, semantic HTML document', async () => {
    const body = await (await app.request('/')).text();

    expect(body).toMatch(/^<!doctype html>/i);
    expect(body).toContain('<html lang="en">');
    expect(body).toMatch(/<title>[^<]*AgentClinic[^<]*<\/title>/);
    expect(body).toMatch(/<main>[\s\S]*<\/main>/);
  });
});
