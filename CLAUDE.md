# CLAUDE.md — transit-tracker

Context for AI agents working in this repo. Keep this under 200 lines. Only what you can't infer from the code.

## What this is

A Vercel-hosted Next.js (App Router, TypeScript strict) app that aggregates live transit departures (NJ Transit, PATH, MTA, Amtrak) into a unified feed, renders a TV/kiosk display, and feeds a Raspberry Pi LED map.

## Commands

```bash
npm install       # install deps
npm run dev       # dev server → http://localhost:3000
npm run build     # production build (must pass before PR)
npm run test      # run test suite
npm run lint      # eslint
```

> If a command above is not yet wired up, that's a Phase 0 task in TODO.md — add it, don't guess.

## Directory map

| Path | Purpose |
| --- | --- |
| `src/app/` | Next.js routes: UI pages + `api/` handlers |
| `src/components/` | React components (display board, station picker) |
| `src/lib/sources/` | One adapter per agency, each implements `TransitSource` |
| `src/lib/gtfs/` | Shared GTFS-Realtime protobuf decoding |
| `src/types/` | Shared types (`Departure`, `Agency`, etc.) |
| `tests/` | Tests, mirrors `src/`; fixtures for each agency feed |
| `hardware/rpi-led/` | Raspberry Pi LED client (Python, `rpi_ws281x`) |
| `docs/spec.md` | Source of truth for requirements |
| `docs/adr/` | Architecture decision records |

## Conventions & gotchas

- **Adapters are the seam.** Add a new agency by implementing `TransitSource` in `src/lib/sources/` — never scatter agency-specific logic into routes or UI.
- Normalize everything to the `Departure` type (see `docs/spec.md`). UI and hardware only ever see `Departure`.
- Agency feeds are flaky and rate-limited: always test against **recorded fixtures**, not live endpoints. Isolate failures per-source.
- Secrets come from env vars only (`.env.local`, see `.env.example`). Never hardcode keys.
- Functional/declarative style; `const` over `let`; async/await; named exports; early returns.

## Workflow (follow in order)

1. **Read `TODO.md`** — find the current phase and next unchecked task.
2. **Run the tests first** (`npm run test`) to orient and confirm a green baseline.
3. **Red:** write a failing test for the change.
4. **Green:** implement until tests pass.
5. Review your own diff. Keep it small and focused.
6. Commit with a descriptive message.
7. **Compound loop:** if you learned something durable (an agency quirk, a gotcha), record it in `TODO.md` → Lessons Learned and update this file.

## Boundaries

- Don't refactor unrelated code or remove existing tests.
- Don't add heavy dependencies without an ADR in `docs/adr/`.
- Don't call live agency APIs in tests.
