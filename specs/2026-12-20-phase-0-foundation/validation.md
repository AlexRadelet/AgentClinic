# Validation: Phase 0 (Foundation)

Phase 0 can be merged when **every box below is ticked**. Steps are in
[plan.md](./plan.md). Scope is in [requirements.md](./requirements.md).

## 1. Automated checks (all must pass locally, from a clean install)

Start from a clean install: `rm -rf node_modules dist && npm ci`.

- [x] `npm run typecheck` exits with code 0.
- [x] `npm run lint` exits with code 0 and reports no warnings.
- [x] `npm test` exits with code 0. At least one test covers `GET /`.
- [x] `npm run build` exits with code 0 and writes `dist/index.js`.
- [x] `npx prettier --check .` reports no formatting changes.

## 2. Behavior of `GET /`

These are covered by `tests/unit/home.test.ts`:

- [x] Status is `200`.
- [x] `Content-Type` starts with `text/html`.
- [x] The body contains "AgentClinic is open".

Check these by hand, or with a test assertion:

- [x] The HTML starts with `<!doctype html>`, has `<html lang="en">`, a
      `<title>` that contains "AgentClinic", and a `<main>` element.
      _(Covered by a test assertion.)_

## 3. Manual checks

- [ ] `npm run dev` starts. Opening the URL it prints shows
      "AgentClinic is open", styled with the project font.
      _(Server and text checked over HTTP; the font still needs a look in a
      browser.)_
- [x] `/style.css` and the fonts load without 404 errors (browser
      Network tab). _(Checked over HTTP, in dev and with `npm start`.)_
- [x] With JavaScript turned off in the browser, the page looks the same.
      _(The production HTML contains no `<script>`.)_
- [x] Editing the text in `src/server.tsx` while `npm run dev` runs updates
      the page without restarting the server.
- [x] `npm run build && npm start` serves the same page.

## 4. Cleanup and constitution compliance

- [x] `index.html` and `src/main.ts` no longer exist.
- [x] A search for `WebStorm`, `WS playground`, `counter`, and `//TIP`
      finds nothing outside `node_modules/` and `specs/`.
- [x] No `any` without a comment explaining it (`grep -rn ": any" src tests`).
- [x] `tsconfig.json` still has `"strict": true`.
- [x] `package.json` declares `"engines": { "node": ">=22" }`.

## 5. CI

- [x] `.github/workflows/ci.yml` exists and runs `npm ci`, typecheck, lint,
      test, and build on Node 22, on `push` and `pull_request`.
- [x] If a GitHub remote exists, the latest run on the branch is green. If
      there is no remote yet, this box is ticked once the workflow file has
      been reviewed, and the first real run is checked after the remote is
      created.

## 6. Documentation

- [x] Roadmap items 0.1 to 0.4 are marked ☑ in `specs/roadmap.md`.
- [x] `src/README.md` lists the commands to run, test, and build the site.
