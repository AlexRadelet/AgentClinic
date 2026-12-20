# Requirements: Phase 0 (Foundation)

Covers roadmap items **0.1 to 0.4** (see [roadmap.md](../roadmap.md)).
The implementation steps are in [plan.md](./plan.md). The merge checks
are in [validation.md](./validation.md).

## Context

The repository is a WebStorm "playground" scaffold: a client-side Vite app
with a demo counter (`index.html`, `src/main.ts`), WebStorm branding in
`public/`, and an IDE tutorial in comments. It has no commits yet, and no
GitHub remote.

The constitution ([mission.md](../mission.md), [tech-stack.md](../tech-stack.md))
calls for a **server-first** TypeScript app: Hono renders HTML with JSX on
the server, and pages work without JavaScript. Phase 0 turns the scaffold
into that foundation. It adds no product features.

## Goal

At the end of Phase 0, a developer can clone the repo and run `npm install`
and `npm run dev`. They see a server-rendered page that says
"AgentClinic is open". They can run typecheck, lint, tests, and build with
one command each, or all of them with `npm run validate`. CI runs
`npm run validate` on every push.

## In scope

### 0.1 Clean up the scaffold

- Remove the demo counter, the WebStorm `//TIP` comments, and the demo markup.
- Remove WebStorm branding from `public/`: `webstorm-logo.svg`,
  `webstorm-icon-logo.svg`, `technologies.svg`, and `javascript.svg`.
- Keep the fonts (`public/fonts/`) and `public/background.svg`. Reduce
  `public/style.css` to a neutral base (font faces, reset, body). Remove the
  demo rules (`.counter`, `.logo`, `.technologies`, and similar).
- The site name is "AgentClinic" everywhere: page title and `package.json`
  (already `agentclinic`).

### 0.2 Hono server up

- Add `hono`, `@hono/node-server`, and `@hono/vite-dev-server` (and
  `@hono/vite-build` for the production build).
- Add `src/server.tsx`, which exports the Hono app. `GET /` returns a
  server-rendered JSX page that contains "AgentClinic is open".
- `npm run dev` serves the app through Vite, with hot reload.
- Static files in `public/` are still served (fonts, CSS).

### 0.3 Tooling

- Add ESLint (flat config) with `typescript-eslint`, compatible with
  Prettier.
- Add Vitest and a first test for `GET /` using `app.request()`, without a
  running server.
- Add the scripts `typecheck`, `lint`, `test`, `format`, and
  `format:check`, and keep `build` working.
- Add `validate`, which runs typecheck, lint, format check, test, and build
  in that order (decision D10).
- Express the items of [validation.md](./validation.md) as Vitest tests
  wherever a test can check them (D10).

### 0.4 CI

- Add `.github/workflows/ci.yml`. On every push and pull request, it runs
  `npm ci` and `npm run validate` on Node 22.

## Out of scope

- Shared layout, visual identity, landing page, and 404 page (Phase 1).
- Database, Drizzle, and seed data (Phase 2).
- Playwright and end-to-end tests (Phase 7).
- Deployment target (Phase 7.4). The production build must succeed, but it
  is not deployed.
- Creating the GitHub remote. The workflow is written now and runs once a
  remote exists.

## Decisions

| #   | Decision                                                                                                                                                                              | Rationale                                                                                                    |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| D1  | **Delete `index.html` and `src/main.ts`.** Hono renders every page. There is no client entry point.                                                                                   | Principle 4, "Server-first". A client entry can come back later for htmx (roadmap 6.5).                      |
| D2  | **Hono JSX** (`jsx: react-jsx`, `jsxImportSource: hono/jsx`) and no React.                                                                                                            | As decided in tech-stack.md.                                                                                 |
| D3  | **Vite stays the dev server and build tool.** Use `@hono/vite-dev-server` in dev and `@hono/vite-build/node` for the build.                                                           | Reuses the existing scaffold, as in tech-stack.md.                                                           |
| D4  | **`tsc --noEmit` is the `typecheck` script.** `build` only runs `vite build`.                                                                                                         | Keeps the type check and the bundling separate. CI runs both.                                                |
| D5  | **The server entry file is `src/server.tsx`.** tech-stack.md says `server.ts`, but the file contains JSX.                                                                             | A `.tsx` extension is needed for JSX. This is a small deviation from the proposed layout.                    |
| D6  | **Tests live in `tests/unit/` and `tests/integration/`.**                                                                                                                             | Matches the layout in tech-stack.md.                                                                         |
| D7  | **Node 22 LTS or newer**, declared in `package.json` `engines` and used in CI.                                                                                                        | As stated in tech-stack.md.                                                                                  |
| D8  | **npm** is the package manager, and `package-lock.json` is committed.                                                                                                                 | The repo already uses npm scripts. CI uses `npm ci`.                                                         |
| D9  | **These spec files are written in English.**                                                                                                                                          | Consistent with the rest of `specs/`.                                                                        |
| D10 | **Validation is automated.** Each `validation.md` item has an ID, and a Vitest test named after it when a test can check it. `npm run validate` is the merge gate, locally and in CI. | Added when replanning after Phase 0, following tech-stack.md. Keeps manual checks to what a test cannot see. |
| D11 | **The web UI is responsive.** The base stylesheet is mobile-first with fluid sizes, the page has a viewport meta tag, and Vitest checks the rules that HTML and CSS can show.         | Added when replanning after Phase 0: mission principle 7 and the "Responsive design" rules in tech-stack.md. |

## Constraints

- TypeScript strict mode stays on. No `any` without a comment explaining it.
- Formatting follows the existing `.prettierrc`.
- The `GET /` page must be valid, semantic HTML (`<!doctype html>`,
  `lang="en"`, `<title>`, `<main>`), and must work with JavaScript turned
  off.
- The page and the base stylesheet follow the
  [responsive design](../tech-stack.md#responsive-design) rules: viewport
  meta tag, mobile-first CSS, fluid sizes, and no horizontal scrolling from
  320px up (decision D11).
- Each task group leaves the repo in a working state.
