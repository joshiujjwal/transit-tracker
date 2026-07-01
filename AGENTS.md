# AGENTS.md — transit-tracker

Instructions for coding agents (OpenAI Codex / compatible). Web UI + hardware client for live transit displays.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in agency API keys
npm run dev                  # http://localhost:3000
```

Hardware client:

```bash
cd hardware/rpi-led
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

## Code style

- **TypeScript strict** — no `any` in exported/public interfaces.
- Prefer functional/declarative patterns; `const` over `let`; never `var`.
- `async`/`await` over `.then()` chains.
- **Named exports** over default exports.
- Early returns to reduce nesting.
- Comment only non-obvious logic.
- One agency adapter per file in `src/lib/sources/`, each implementing `TransitSource`. All data normalizes to the `Departure` type.

## Testing (red/green TDD)

1. Write the failing test first and confirm it fails.
2. Implement until it passes.
3. Never skip the red phase; never delete existing tests.
4. Test adapters against **recorded fixtures** — do not hit live agency APIs.
5. Cover edge cases: missing key, upstream 5xx, empty/stale feed, cancelled trains.

```bash
npm run test
npm run lint
npm run build
```

All three must pass before opening a PR.

## Pull requests

- Keep PRs small and single-purpose.
- **Include evidence:** test output; for UI changes, a screenshot/recording of `/display`; for `/api/feed`, sample curl output.
- Review AI-generated code and PR descriptions yourself — they may be wrong.
- Reference the relevant `TODO.md` task / phase.
