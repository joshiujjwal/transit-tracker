# GitHub Copilot Instructions — transit-tracker

## Stack

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS
- Vercel (Serverless/Edge routes + cron)
- GTFS-Realtime protobuf feeds
- Hardware client: Python + `rpi_ws281x` (Raspberry Pi LED strip)

## Architecture

- Each transit agency is an **adapter** in `src/lib/sources/` implementing the `TransitSource` interface.
- Everything normalizes to the shared `Departure` type in `src/types/`.
- Shared GTFS-Realtime decoding lives in `src/lib/gtfs/`.
- Routes live in `src/app/` (`/api/feed`, `/api/health`, `/display`, `/`).

## Coding conventions

- No `any` in public interfaces. Prefer precise types and discriminated unions for status.
- Functional/declarative style; `const` over `let`; never `var`.
- `async`/`await`, not `.then()` chains.
- Named exports; early returns; comment only non-obvious logic.
- Keep agency-specific logic inside its adapter — never in UI or route handlers.

## Testing conventions

- Red/green TDD: failing test first, then implement.
- Test adapters against recorded fixtures under `tests/`; never call live APIs in tests.
- Cover error paths: missing API key, upstream failure, empty/stale feed, cancelled trains.
- Descriptive test names: "should [behavior] when [condition]".

## Security

- Secrets via env vars only (`.env.local`); never hardcode or commit keys.
- Sanitize any user-provided station/route params before use.

## Boundaries

- Only modify files relevant to the task.
- Don't refactor or "clean up" unrelated code unless asked.
- Don't remove existing tests.
- Don't add heavy dependencies without an ADR in `docs/adr/`.
