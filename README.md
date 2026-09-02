# test

A minimal [Express](https://expressjs.com/) web app used as a runnable starting
point for this repository, plus a Cloud Agent development environment.

## Stack

- Node.js 22 / npm
- Express (HTTP API + static frontend)
- Node's built-in test runner + `supertest`
- ESLint (flat config)

## Getting started

```bash
npm ci        # install dependencies
npm run dev   # start the server with auto-reload on http://localhost:3000
```

Then open http://localhost:3000 to use the Task Board UI.

## Commands

| Command        | Description                                  |
| -------------- | -------------------------------------------- |
| `npm start`    | Start the production server                   |
| `npm run dev`  | Start the server with `--watch` auto-reload   |
| `npm test`     | Run the automated test suite                  |
| `npm run lint` | Lint the codebase with ESLint                 |

## API

| Method | Path                    | Description              |
| ------ | ----------------------- | ------------------------ |
| GET    | `/api/health`           | Health check             |
| GET    | `/api/tasks`            | List tasks               |
| POST   | `/api/tasks`            | Create a task (`title`)  |
| POST   | `/api/tasks/:id/toggle` | Toggle a task's done flag |

Tasks are stored in memory, so they reset when the server restarts.

## Cloud Agent environment

The `.cursor/environment.json` file configures the Cloud Agent development
environment: it installs dependencies with `npm ci` and runs the dev server in a
persistent terminal so the app is available while an agent works.
