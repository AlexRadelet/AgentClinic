# Roadmap

The high-level implementation order, going from **foundation to features**.
Each phase is deliberately small: a phase should take one sitting, end in a
working and deployable site, and include tests for what it adds.

A phase is done when `npm run validate` passes and CI is green. Its
`validation.md` criteria are written as Vitest tests wherever possible (see
[tech-stack.md](./tech-stack.md#validating-a-phase)).

Every page a phase adds is **responsive**: it works from a 320px phone to a
wide desktop, mobile-first, with no horizontal scrolling (see
[tech-stack.md](./tech-stack.md#responsive-design)). Each phase that adds or
changes pages checks them at the phone, tablet, and desktop reference
viewports.

Legend: ☐ not started · ◐ in progress · ☑ done

---

## Phase 0: Foundation

### 0.1 Clean up the scaffold ☑

- Remove the WebStorm demo counter, its tips, and its demo markup.
- Rename the site to "AgentClinic" in `index.html` and `package.json`.

### 0.2 Hono server up ☑

- Add Hono, `@hono/node-server`, and `@hono/vite-dev-server`.
- Make `GET /` return "AgentClinic is open" from server-rendered JSX.
- `npm run dev` serves it with hot reload.

### 0.3 Tooling ☑

- Add ESLint, Vitest, and the first route test for `GET /`.
- Add `npm run typecheck`, `npm run lint`, and `npm test` scripts.
- Add `npm run validate`, which runs every check, and turn the phase's
  validation items into Vitest tests.

### 0.4 CI ☑

- Add a GitHub Actions workflow that runs `npm run validate` on every push
  and pull request.

## Phase 1: Layout shell

### 1.1 Base layout ☐

- Add a shared JSX `Layout` with a header, nav, main area, and footer.
- Use semantic HTML and add a skip link.
- Lay it out mobile-first: the nav wraps or stacks on phones, without
  needing JavaScript, and its links are easy to tap.
- The `Layout` owns the viewport meta tag, so every page gets it.

### 1.2 Visual identity ☐

- Define CSS design tokens: colors, a fluid type scale (`clamp()`), spacing,
  and the shared breakpoints.
- Give the clinic a calming but cheeky palette. Make it responsive down to
  320px.

### 1.3 Landing page ☐

- Add a hero with the tagline "Relief for AI agents from their humans" and
  calls to action that point to the sections to come.
- The hero stacks on phones and the calls to action are full-width there.

### 1.4 Not-found page ☐

- Add a friendly 404 page, such as "This page hallucinated."

## Phase 2: Data layer

### 2.1 SQLite + Drizzle ☐

- Set up the database client, drizzle-kit config, and a `npm run db:migrate`
  script.

### 2.2 Seed script ☐

- Add `npm run db:seed` and a test database setup for Vitest.

## Phase 3: Ailments

### 3.1 Ailments schema + seed ☐

- Add an `ailments` table (name, slug, description, severity, symptoms).
- Seed it with about 8 funny ailments.

### 3.2 Ailments list page ☐

- Add `GET /ailments`, which lists ailments as cards.
- The cards sit in a responsive grid: one column on phones, more as the
  screen widens.

### 3.3 Ailment detail page ☐

- Add `GET /ailments/:slug`, which returns 404 for an unknown slug.

## Phase 4: Therapies

### 4.1 Therapies schema + seed ☐

- Add a `therapies` table (name, slug, description, duration).
- Add a join table linking ailments to the therapies that treat them.

### 4.2 Therapies pages ☐

- Add `GET /therapies` and `GET /therapies/:slug`.
- Reuse the responsive card grid from the ailments list.

### 4.3 Cross-linking ☐

- Each ailment page lists "Recommended therapies".
- Each therapy page lists "Treats".

## Phase 5: Agent patients

### 5.1 Agents schema + seed ☐

- Add an `agents` table (name, model, bio, avatar) and an `agent_ailments`
  table.

### 5.2 Agent pages ☐

- Add `GET /agents` and `GET /agents/:slug`, with each agent's current
  ailments.
- Profiles stack the avatar above the details on phones, and avatars scale
  with their container.

### 5.3 Check in a new agent ☐

- Add a form at `/agents/new`, validated with Zod on the server.
- Show inline errors and work without JavaScript.
- Inputs are full-width on phones, with tap-friendly controls.

## Phase 6: Booking appointments

### 6.1 Appointment schema ☐

- Add an `appointments` table (agent, therapy, start time, status).
- Seed it with therapist availability slots.

### 6.2 Booking form ☐

- Add `/appointments/new`, where the user picks an agent, a therapy, and a
  free slot.
- Prevent double-booking on the server.
- The slot picker works on phones: slots wrap into a grid of tap-friendly
  buttons, with no horizontal scrolling of the page.

### 6.3 Confirmation ☐

- Add a confirmation page and a list of upcoming appointments on each
  agent's page.

### 6.4 Cancel / reschedule ☐

- Let users cancel or move an appointment.

### 6.5 Progressive enhancement ☐

- Use htmx to refresh the available slots when the therapy changes. The form
  keeps working without it.

## Phase 7: Polish & launch

### 7.1 Accessibility pass ☐

- Check keyboard navigation, focus states, and contrast, and run axe checks
  in Playwright.
- Check every page at 200% zoom and at the 320px phone viewport.

### 7.2 End-to-end journeys ☐

- Cover browse ailment → therapy → book appointment with Playwright in three
  browsers.
- Run the journeys at the phone and desktop viewports, and fail if a page
  scrolls horizontally.

### 7.3 Performance & SEO ☐

- Add meta tags and Open Graph images. Check that Lighthouse scores at least
  90 in every category, on both its mobile and desktop profiles.

### 7.4 Deploy ☐

- Add a production build and a deploy target. Document how to run the site
  in the README.

---

## Later (not committed)

- A JSON API so real agents can check in themselves
- Therapist profiles and reviews
- Email or webhook appointment reminders
- Accounts and authentication
