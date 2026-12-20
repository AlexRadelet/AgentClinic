# AgentClinic

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and
- Susan in product has a set of features about agents and their aliments, therapies, and booking appoints
- Steve in marketing wants an attractive site that works well with a modern browser

## Development

Requires **Node.js 22 or newer**. The project spec lives in `specs/`.

```sh
npm install        # install dependencies
npm run dev        # dev server with hot reload (URL printed in the terminal)
```

| Command                | What it does                                                        |
| ---------------------- | ------------------------------------------------------------------- |
| `npm run dev`          | Serves the Hono app through Vite, with hot reload                   |
| `npm run build`        | Builds the Node server into `dist/index.js`                         |
| `npm start`            | Runs the production build on http://localhost:3000                  |
| `npm test`             | Runs the Vitest unit and integration tests (`tests/`)               |
| `npm run typecheck`    | Type-checks the project with `tsc --noEmit`                         |
| `npm run lint`         | Lints with ESLint (`typescript-eslint`), no warnings                |
| `npm run format`       | Formats every file with Prettier                                    |
| `npm run format:check` | Checks formatting without changing files                            |
| `npm run validate`     | Typecheck, lint, format check, tests, build; stops at first failure |

`npm run validate` is the merge gate for each phase (see `specs/tech-stack.md`).
CI (GitHub Actions) runs the same command on every push and pull request.
