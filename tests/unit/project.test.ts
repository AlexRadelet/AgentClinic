// Covers specs/2026-12-20-phase-0-foundation/validation.md, section 3:
// project setup that used to be checked by hand. Each test name starts with
// the ID of the validation item it checks.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const thisFile = fileURLToPath(import.meta.url);
const root = resolve(thisFile, '../../..');

const read = (path: string) => readFileSync(join(root, path), 'utf8');
const readJson = (path: string): unknown => JSON.parse(read(path));

interface PackageJson {
  engines?: { node?: string };
  scripts?: Record<string, string>;
}
const pkg = readJson('package.json') as PackageJson;

/**
 * Text files Git would commit (tracked, or new and not ignored), minus
 * specs/, CHANGELOG.md and this test file. Respecting .gitignore skips node_modules/,
 * dist/ and editor folders such as .idea/.
 */
function sourceFiles(): string[] {
  const binary = /\.(woff2?|png|jpe?g|gif|ico)$/i;
  const files = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard'],
    { cwd: root, encoding: 'utf8' },
  )
    .split('\n')
    .filter(Boolean);

  return (
    files
      // specs/ and CHANGELOG.md describe history, which may name the scaffold.
      .filter(
        (file) =>
          !file.startsWith('specs/') &&
          file !== 'CHANGELOG.md' &&
          !binary.test(file),
      )
      .map((file) => join(root, file))
      .filter((path) => path !== thisFile && existsSync(path))
  );
}

describe('Phase 0 project setup', () => {
  it('[P0-3.1] the client demo entry points are gone', () => {
    expect(existsSync(join(root, 'index.html'))).toBe(false);
    expect(existsSync(join(root, 'src/main.ts'))).toBe(false);
  });

  it('[P0-3.2] no WebStorm demo leftovers outside specs/', () => {
    const leftovers = /WebStorm|WS playground|\/\/TIP/i;
    const offenders = sourceFiles()
      .filter((file) => leftovers.test(readFileSync(file, 'utf8')))
      .map((file) => relative(root, file));

    expect(offenders).toEqual([]);
  });

  it('[P0-3.3] TypeScript strict mode is on', () => {
    expect(read('tsconfig.json')).toMatch(/"strict":\s*true/);
  });

  it('[P0-3.4] package.json requires Node 22 or newer', () => {
    expect(pkg.engines?.node).toBe('>=22');
  });

  it('[P0-3.5] the stylesheet and fonts exist in public/', () => {
    for (const asset of [
      'public/style.css',
      'public/fonts/JetBrainsSans-Regular.woff2',
      'public/fonts/JetBrainsMono-Regular.woff2',
    ]) {
      expect(existsSync(join(root, asset)), asset).toBe(true);
    }
  });

  it('[P0-3.6] `npm run validate` runs every check, in order', () => {
    expect(pkg.scripts?.validate).toBe(
      'npm run typecheck && npm run lint && npm run format:check && npm test && npm run build',
    );
  });

  it('[P0-3.7] CI runs `npm ci` and `npm run validate` on Node 22, on push and pull request', () => {
    const ci = read('.github/workflows/ci.yml');

    expect(ci).toMatch(/^\s*push:/m);
    expect(ci).toMatch(/^\s*pull_request:/m);
    expect(ci).toMatch(/node-version:\s*22\b/);
    expect(ci).toMatch(/run:\s*npm ci\b/);
    expect(ci).toMatch(/run:\s*npm run validate\b/);
  });

  it('[P0-3.8] roadmap items 0.1 to 0.4 are marked done', () => {
    const roadmap = read('specs/roadmap.md');

    for (const item of ['0.1', '0.2', '0.3', '0.4']) {
      expect(roadmap, item).toMatch(new RegExp(`^### ${item} .* ☑$`, 'm'));
    }
  });

  it('[P0-3.9] the README documents every npm script', () => {
    const readme = read('src/README.md');
    const undocumented = Object.keys(pkg.scripts ?? {}).filter(
      (name) =>
        !readme.includes(`npm run ${name}`) && !readme.includes(`npm ${name}`),
    );

    expect(undocumented).toEqual([]);
  });
});
