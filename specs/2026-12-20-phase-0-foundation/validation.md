# Validation: Phase 0 (Foundation)

Phase 0 can be merged when **every box below is ticked**. Steps are in
[plan.md](./plan.md). Scope is in [requirements.md](./requirements.md).

As set in [tech-stack.md](../tech-stack.md#validating-a-phase), each item has
an ID. Items marked _(test)_ are checked by a Vitest test whose name starts
with that ID, so `npm run validate` covers them. Items marked _(manual)_ are
the few that a test cannot see.

## 1. The gate

- [x] **P0-1.1** From a clean install (`rm -rf node_modules dist && npm ci`),
      `npm run validate` exits with code 0. It runs, in order and stopping at
      the first failure:
  - `typecheck`: `tsc --noEmit`, strict mode.
  - `lint`: ESLint with `typescript-eslint` strict rules and no warnings. This
    also forbids `any` without an explicit disable comment.
  - `format:check`: Prettier reports no changes.
  - `test`: every Vitest test below passes.
  - `build`: `vite build` writes `dist/index.js`.

## 2. Behavior of `GET /`

Tests in `tests/unit/home.test.ts`.

- [x] **P0-2.1** _(test)_ Status is `200`.
- [x] **P0-2.2** _(test)_ `Content-Type` starts with `text/html`.
- [x] **P0-2.3** _(test)_ The body contains "AgentClinic is open".
- [x] **P0-2.4** _(test)_ The HTML starts with `<!doctype html>`, has
      `<html lang="en">`, a `<title>` that contains "AgentClinic", and a
      `<main>` element.
- [x] **P0-2.5** _(test)_ The page works without JavaScript: it contains no
      `<script>`.
- [x] **P0-2.6** _(test)_ The page links `/style.css`.

## 3. Project setup

Tests in `tests/unit/project.test.ts`.

- [x] **P0-3.1** _(test)_ `index.html` and `src/main.ts` no longer exist.
- [x] **P0-3.2** _(test)_ No file that Git would commit, outside `specs/`
      and `CHANGELOG.md` (both describe history), contains `WebStorm`,
      `WS playground`, or `//TIP`.
- [x] **P0-3.3** _(test)_ `tsconfig.json` has `"strict": true`.
- [x] **P0-3.4** _(test)_ `package.json` declares
      `"engines": { "node": ">=22" }`.
- [x] **P0-3.5** _(test)_ `public/style.css` and both font files exist.
- [x] **P0-3.6** _(test)_ The `validate` script runs typecheck, lint, format
      check, test, and build, in that order.
- [x] **P0-3.7** _(test)_ `.github/workflows/ci.yml` runs `npm ci` and
      `npm run validate` on Node 22, on `push` and `pull_request`.
- [x] **P0-3.8** _(test)_ Roadmap items 0.1 to 0.4 are marked ☑ in
      `specs/roadmap.md`.
- [x] **P0-3.9** _(test)_ `src/README.md` documents every npm script.

## 4. Dev server and production build

P0-4.3 is tested in `tests/integration/production-server.test.ts`, which
builds the app, starts `node dist/index.js`, and requests it over HTTP.

- [ ] **P0-4.1** _(manual)_ `npm run dev`, then open the printed URL in a
      browser: the page shows "AgentClinic is open" in the JetBrains Sans
      font.
- [x] **P0-4.2** _(manual)_ Editing the text in `src/server.tsx` while
      `npm run dev` runs updates the page without restarting the server.
- [x] **P0-4.3** _(test)_ `npm run build && npm start` serves the same page
      as the app on port 3000, `/style.css` and both fonts load with the
      right content type, and an unknown path answers 404.

## 5. CI

- [x] **P0-5.1** The latest CI run on the branch is green.

## 6. Responsive design

Added when replanning (decision D11). The rules are in
[tech-stack.md](../tech-stack.md#responsive-design). Tests in
`tests/unit/responsive.test.ts`.

- [x] **P0-6.1** _(test)_ The page has
      `<meta name="viewport" content="width=device-width, initial-scale=1">`,
      and does not disable zooming.
- [x] **P0-6.2** _(test)_ No stylesheet in `public/` sets a `width`,
      `min-width`, `inline-size`, or `min-inline-size` wider than 320px.
- [x] **P0-6.3** _(test)_ Stylesheets are mobile-first: no `max-width`
      media queries.
- [x] **P0-6.4** _(test)_ The base styles wrap long words and keep images
      inside their container.
- [ ] **P0-6.5** _(manual)_ In the browser's device toolbar, the home page
      has no horizontal scrolling and stays readable at the phone
      (320 × 640), tablet (768 × 1024), and desktop (1280 × 800) viewports,
      and at 200% zoom.
