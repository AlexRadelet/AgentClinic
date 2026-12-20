// Covers specs/2026-12-20-phase-0-foundation/validation.md, section 6:
// the responsive design rules of specs/tech-stack.md that HTML and CSS can
// show. Each test name starts with the ID of the validation item it checks.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import app from '../../src/server';

const root = resolve(fileURLToPath(import.meta.url), '../../..');

/** Every stylesheet under public/, with its comments removed. */
function stylesheets(
  dir = join(root, 'public'),
): { file: string; css: string }[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return stylesheets(path);
    if (!entry.name.endsWith('.css')) return [];
    const css = readFileSync(path, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    return [{ file: relative(root, path), css }];
  });
}

describe('responsive design', () => {
  it('[P0-6.1] the page has a viewport meta tag that allows zooming', async () => {
    const body = await (await app.request('/')).text();
    const viewport = /<meta name="viewport" content="([^"]*)"/.exec(body)?.[1];

    expect(viewport).toBe('width=device-width, initial-scale=1');
    expect(viewport).not.toMatch(/user-scalable|maximum-scale/);
  });

  it('[P0-6.2] no stylesheet sets a fixed width wider than 320px', () => {
    // A declaration (not a media query condition) such as `width: 600px`,
    // `min-width: 480px` or `inline-size: 400px`.
    const fixedWidth =
      /(?:^|[;{\s])((?:min-)?(?:width|inline-size))\s*:\s*(\d+(?:\.\d+)?)px/g;
    const tooWide = stylesheets().flatMap(({ file, css }) =>
      [...css.matchAll(fixedWidth)]
        .filter((match) => Number(match[2]) > 320)
        .map((match) => `${file}: ${match[1]}: ${match[2]}px`),
    );

    expect(tooWide).toEqual([]);
  });

  it('[P0-6.3] stylesheets are mobile-first: no max-width media queries', () => {
    const desktopFirst = stylesheets()
      .filter(({ css }) => /@media[^{]*max-width/.test(css))
      .map(({ file }) => file);

    expect(desktopFirst).toEqual([]);
  });

  it('[P0-6.4] the base styles keep media and long words inside the page', () => {
    const css = stylesheets()
      .map(({ css }) => css)
      .join('\n');

    expect(css).toMatch(/overflow-wrap:\s*(break-word|anywhere)/);
    expect(css).toMatch(/\bimg\b[^{]*\{[^}]*max-inline-size:\s*100%/);
  });
});
