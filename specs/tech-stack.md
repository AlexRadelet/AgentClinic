# Tech Stack

The guiding constraint: **server-side TypeScript on a popular, reliable
stack** (Mary), producing **an attractive site for modern browsers** (Steve).

## Recommendation: Hono + server-rendered JSX

We recommend **[Hono](https://hono.dev)** as the server framework, rendering
HTML on the server with Hono's built-in JSX.

Why Hono:

- **TypeScript-first.** Request, response, and route types are inferred, so
  there is no separate `@types` layer to keep in sync.
- **Popular and actively maintained.** It is widely adopted and built on web
  standards (`Request`/`Response`), so the skills carry over to other
  runtimes.
- **Server-rendered JSX without React.** We get typed, composable HTML
  components with no client framework and no hydration step.
- **Works with the existing Vite scaffold.** `@hono/vite-dev-server` gives us
  Vite's dev server and hot reload for the Hono app.
- **Small and fast.** It has few dependencies and starts quickly.

Alternatives we considered:

| Option  | Why we did not choose it                                                                   |
| ------- | ------------------------------------------------------------------------------------------ |
| Express | Very popular, but it was designed before TypeScript and async. Typing it is clunky.        |
| Fastify | Strong choice. It is more ceremony than this project needs, and has no built-in JSX views. |
| Next.js | Full-stack React. Heavier than we need, and it would replace the Vite scaffold.            |
| NestJS  | Enterprise-grade, with heavy decorators and boilerplate. Overkill here.                    |

## The stack

| Layer                    | Choice                             | Notes                                                                                                                             |
| ------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Language                 | **TypeScript** (strict)            | Already configured in `tsconfig.json`. Adds `jsx: react-jsx` with `jsxImportSource: hono/jsx`.                                    |
| Runtime                  | **Node.js 22 LTS** or newer        | Served with `@hono/node-server`.                                                                                                  |
| Server framework         | **Hono**                           | Routing, middleware, and server-side JSX rendering.                                                                               |
| Dev server / build       | **Vite** (already in the repo)     | Uses `@hono/vite-dev-server` in dev and `vite build` for the server and assets.                                                   |
| Input validation         | **Zod** + `@hono/zod-validator`    | Validates form and route input on the server, with shared types.                                                                  |
| Database                 | **SQLite**                         | One file, no extra infrastructure. Accessed with `better-sqlite3`.                                                                |
| Data access / migrations | **Drizzle ORM** + drizzle-kit      | Typed schema, queries, and SQL migrations.                                                                                        |
| Progressive enhancement  | **htmx** (optional, small)         | Partial page updates, such as picking a time slot, without a client framework.                                                    |
| Styling                  | **Modern plain CSS**               | Mobile-first and responsive. Custom properties, nesting, container queries, and `:has()`. Builds on `public/style.css` and fonts. |
| Unit / integration tests | **Vitest**                         | Tests route handlers with Hono's `app.request()` and no running server. Also encodes each phase's validation.                     |
| End-to-end tests         | **Playwright**                     | Tests key user journeys in Chromium, Firefox, and WebKit.                                                                         |
| Formatting               | **Prettier** (already in the repo) | Uses the existing `.prettierrc`.                                                                                                  |
| Linting                  | **ESLint** + `typescript-eslint`   | Added in Phase 0.                                                                                                                 |
| CI                       | **GitHub Actions**                 | Runs `npm run validate` on every push and pull request. E2E tests join it in Phase 7.                                             |

## Validating a phase

Each phase spec has a `validation.md` that says when the work can be merged.
We turn those criteria into **Vitest tests** wherever we can, instead of
leaving them as manual checks:

- Give each item in `validation.md` an ID made of the phase and its
  position, such as `P3-2.1` (phase 3, section 2, item 1).
- Each behavior in `validation.md` (status codes, page content, HTML
  structure, form errors, booking rules) has at least one Vitest test.
  Start the test name with the item's ID in brackets, such as
  `it('[P3-2.1] lists every ailment', ...)`, and mark the item _(test)_.
- Project setup that a test can read (files, config, scripts, CI) is tested
  the same way, in `tests/unit/project.test.ts`.
- What only the built app shows (static files, the production server) is
  tested in `tests/integration/`. Those tests build the app, start
  `node dist/index.js`, and send real HTTP requests.
- Only what a test cannot see stays manual, such as how a page looks in a
  browser. Mark these items _(manual)_ in `validation.md`.
- **`npm run validate`** is the single command that checks a phase. It runs
  `typecheck`, `lint`, `format:check`, `test`, and `build`, and stops at the
  first failure. A phase is ready to merge when `npm run validate` passes
  locally, CI is green, and the remaining manual items are ticked.

## Proposed project layout

```
agentclinic/
├── specs/               # This constitution: mission, tech stack, roadmap
├── public/              # Static assets (fonts, images, CSS)
├── src/
│   ├── server.ts        # Hono app entry point
│   ├── routes/          # One module per domain: ailments, therapies, agents, appointments
│   ├── views/           # JSX layout and page components
│   ├── db/              # Drizzle schema, client, migrations, seed data
│   └── lib/             # Shared helpers and Zod schemas
├── tests/
│   ├── unit/            # Vitest, app.request() and project setup
│   ├── integration/     # Vitest, built app and production server over HTTP
│   └── e2e/             # Playwright
└── vite.config.ts
```

## Browser support

The site supports the last two versions of Chrome, Edge, Firefox, and
Safari. Pages must still render and submit forms with JavaScript turned off.

## Responsive design

The web UI follows responsive design (mission principle 7). Every page must
work from a **320px-wide phone** to a **wide desktop screen**.

Rules for every page and component:

- **Mobile-first CSS.** Base styles target small screens. Larger layouts are
  added with `min-width` media queries, or with container queries for
  components that live in different places.
- **Shared breakpoints:** `40rem` (about 640px, large phones and small
  tablets) and `64rem` (about 1024px, desktops). Add others only when the
  content needs them.
- **Fluid sizes.** Use `rem`, `%`, `ch`, and `clamp()` for type, spacing, and
  widths. No fixed `width` or `min-width` wider than 320px.
- **No horizontal scrolling** at 320px. Long words and URLs wrap. Wide
  content, such as a table or a timetable, scrolls inside its own container.
- **Viewport meta tag** on every page:
  `<meta name="viewport" content="width=device-width, initial-scale=1">`.
  Never disable zooming (`user-scalable=no` or `maximum-scale`).
- **Readable when zoomed.** Content and controls still work at 200% browser
  zoom.
- **Touch-friendly.** Links, buttons, and form controls have a target of at
  least 44×44 CSS pixels. Nothing depends on hover alone.
- **Flexible media.** Images and embeds never overflow their container
  (`max-width: 100%`).
- **Forms on phones.** Inputs are full width on small screens and use the
  right `type` and `inputmode`, so phones show the right keyboard.

Reference viewports for checks and tests:

| Name    | Size (CSS px) |
| ------- | ------------- |
| Phone   | 320 × 640     |
| Tablet  | 768 × 1024    |
| Desktop | 1280 × 800    |

How we check it:

- **Vitest** checks what the HTML and CSS can show, in
  `tests/unit/responsive.test.ts`: the viewport meta tag, no fixed widths
  wider than 320px, and no `max-width` media queries (mobile-first).
- Until Playwright arrives (Phase 7), each phase's `validation.md` has a
  _(manual)_ item: every new page is checked at the three reference
  viewports with the browser's device toolbar.
- From Phase 7, Playwright runs the key journeys at the phone and desktop
  viewports, and fails if a page scrolls horizontally.

## Conventions

- All code is TypeScript in strict mode. Do not use `any` without a comment
  explaining why.
- Validate all external input with Zod at the route boundary.
- Keep each route module small: parse input, call the db layer, render a
  view.
- Each phase in the roadmap ships with tests for the behavior it adds.
- Each page follows the [responsive design](#responsive-design) rules.
