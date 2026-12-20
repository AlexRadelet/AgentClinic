# Plan: Phase 0 (Foundation)

Scope and decisions are in [requirements.md](./requirements.md). The merge
checks are in [validation.md](./validation.md).

Work through the groups in order. Each group ends in a working state and is
a good place to commit.

---

## 1. Clean up the scaffold (roadmap 0.1)

- **1.1** Delete `index.html` and `src/main.ts` (decision D1).
- **1.2** Delete the WebStorm assets: `public/webstorm-logo.svg`,
  `public/webstorm-icon-logo.svg`, `public/technologies.svg`, and
  `public/javascript.svg`.
- **1.3** Reduce `public/style.css` to its font faces, a reset, and a body style.
  Remove the demo rules.
- **1.4** Check `package.json`: name `agentclinic`, add
  `"engines": { "node": ">=22" }` (D7).
- **1.5** Search the repo for "WebStorm", "WS playground", "counter", and `//TIP`.
  Nothing should be left outside `node_modules/` and `specs/`.

## 2. Hono server up (roadmap 0.2)

- **2.1** Install `hono` and `@hono/node-server`. Install the dev dependencies
  `@hono/vite-dev-server`, `@hono/vite-build`, and `@types/node`.
- **2.2** Update `tsconfig.json`: `jsx: "react-jsx"`, `jsxImportSource: "hono/jsx"`,
  `lib: ["ES2022"]` (no DOM), `types: ["node"]`, and include `src`,
  `tests`, and `vite.config.ts` (D2).
- **2.3** Create `src/server.tsx`. It exports a default Hono app with
  `GET /`, which renders a minimal JSX document (doctype, `lang="en"`,
  title "AgentClinic", link to `/style.css`, `<main>` with an `<h1>`
  "AgentClinic is open").
- **2.4** Create `vite.config.ts` with `@hono/vite-dev-server` (entry
  `src/server.tsx`) for dev, and `@hono/vite-build/node` for build (D3).
- **2.5** Update the scripts: `dev` = `vite`, `build` = `vite build`, and add
  `start` = `node dist/index.js` (D4).
- **2.6** Run `npm run dev` and check `/` and `/style.css` in a browser.
- **2.7** Remove `src/vite-env.d.ts` if nothing uses it any more.

## 3. Tooling (roadmap 0.3)

- **3.1** Install Vitest. Add `vitest.config.ts`, or a `test` block in
  `vite.config.ts`, that finds `tests/unit/**/*.test.ts(x)`.
- **3.2** Write `tests/unit/home.test.ts`. It checks that `GET /` returns status
  200, a `text/html` content type, and a body that contains
  "AgentClinic is open". It uses `app.request()` (D6).
- **3.3** Install `eslint`, `@eslint/js`, `typescript-eslint`, and
  `eslint-config-prettier`. Write `eslint.config.js` (flat config,
  type-aware rules on `src/` and `tests/`, ignore `dist/`).
- **3.4** Add the scripts `typecheck` = `tsc --noEmit`, `lint` = `eslint .`,
  `test` = `vitest run`, and `format` = `prettier --write .`.
- **3.5** Run `npm run format`, then make `typecheck`, `lint`, `test`, and
  `build` pass. Fix any issues they report.
- **3.6** Check that `.gitignore` covers `node_modules/` and `dist/`.

## 4. CI (roadmap 0.4)

- **4.1** Create `.github/workflows/ci.yml`. Trigger on `push` and `pull_request`.
  Use `ubuntu-latest`, `actions/setup-node` with Node 22 and npm cache,
  then run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, and
  `npm run build`.
- **4.2** Commit `package-lock.json` (D8).
- **4.3** If a GitHub remote exists, push and check that the workflow passes.

## 5. Wrap up

- **5.1** Mark 0.1 to 0.4 as ☑ in `specs/roadmap.md`.
- **5.2** Update `src/README.md` with the commands for dev, test, lint,
  typecheck, and build.
- **5.3** Go through [validation.md](./validation.md) and tick every item.

## 6. Replanning: automated validation (on the `replanning` branch)

Added after Phase 0 was validated (decision D10 in
[requirements.md](./requirements.md)).

- **6.1** Add the `validate` script to `package.json`: typecheck, lint,
  format check, test, and build, stopping at the first failure.
- **6.2** Make CI run `npm ci` and `npm run validate` instead of separate
  steps.
- **6.3** Give every item in [validation.md](./validation.md) an ID
  (`P0-x.y`) and mark it _(test)_ or _(manual)_.
- **6.4** Prefix the `GET /` tests in `tests/unit/home.test.ts` with their
  IDs, and add tests for "no `<script>`" and the stylesheet link.
- **6.5** Add `tests/unit/project.test.ts` for the project setup items:
  removed demo files, no leftovers, strict mode, Node engine, public assets,
  `validate` script, CI workflow, roadmap, and README.
- **6.6** Add `tests/integration/production-server.test.ts`. It builds the
  app, starts the production server, and checks the page, the stylesheet,
  the fonts, and a 404 over HTTP. This turns P0-4.3 from manual to tested.
- **6.7** Document the approach in [tech-stack.md](../tech-stack.md) and
  [roadmap.md](../roadmap.md), and add `npm run validate` to the README.
- **6.8** Make the web UI responsive (decision D11): add mission principle
  7 and the "Responsive design" rules in tech-stack.md, and add responsive
  requirements to the UI items of roadmap.md.
- **6.9** Rewrite `public/style.css` mobile-first: fluid type and spacing
  with `clamp()`, a centered `main` with fluid padding, wrapping of long
  words, flexible media, and 44px tap targets for form controls.
- **6.10** Add `tests/unit/responsive.test.ts` for the viewport meta tag,
  fixed widths, mobile-first media queries, and the base styles
  (P0-6.1 to P0-6.4).
