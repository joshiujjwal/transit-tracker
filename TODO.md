# transit-tracker — Task Breakdown

## How to Use This File

Workflow per task:
1. Write tests FIRST (red phase) — confirm they fail.
2. Implement until tests pass (green phase).
3. Review the diff manually.
4. Commit with a descriptive message.
5. Update `CLAUDE.md` / `AGENTS.md` if you learned something new (compound loop).

Each phase is an **evidence gate**: passing tests + human review before moving on.

## Phase 0: Foundation ⬜
- [ ] Initialize Next.js (App Router, TS strict) + Tailwind
- [ ] ESLint + Prettier config
- [ ] Vitest (or Jest) + first smoke test passing
- [ ] `.env.example` with all agency keys documented
- [ ] CI workflow (`.github/workflows/ci.yml`): install → lint → test → build
- [ ] Review AI config files (CLAUDE.md, AGENTS.md, copilot-instructions.md)

## Phase 1: Core Feature — Unified Live Feed ⬜
- [ ] Write spec sections in `docs/spec.md` (done — keep updated)
- [ ] Define shared `Departure` type in `src/types/`
- [ ] Failing tests for `TransitSource` interface + a fixture-based adapter (red)
- [ ] Implement GTFS-RT parser in `src/lib/gtfs/` (green)
- [ ] Implement **NJ Transit** adapter against recorded fixtures
- [ ] Implement **PATH** adapter
- [ ] `GET /api/feed?station=...` route returning normalized `Departure[]`
- [ ] Error handling: upstream down, missing key, stale data → typed errors + edge tests
- [ ] Manual test with evidence (curl output of `/api/feed`)

## Phase 2: Secondary Sources + Display ⬜
- [ ] **MTA** subway adapter (GTFS-RT)
- [ ] **Amtrak** adapter
- [ ] `/display` full-screen board UI (auto-refresh, no interaction needed)
- [ ] Station/line configuration via URL params or config file
- [ ] Caching layer (revalidate) to respect upstream rate limits

## Phase 3: Polish & Harden ⬜
- [ ] Loading / stale / error states in the display
- [ ] Accessibility + high-contrast TV theme
- [ ] Rate-limit + retry/backoff for all adapters
- [ ] Structured logging + basic health endpoint
- [ ] Vercel cron to warm/cache feeds

## Phase 4: Hardware ⬜
- [ ] `hardware/rpi-led/` client: poll `/api/feed`, map departures → LEDs (`rpi_ws281x`)
- [ ] Station→LED index mapping config
- [ ] Wiring diagram + parts list in hardware README
- [ ] End-to-end demo evidence (photo/video of LEDs reacting)

## Phase 5: Ship ⬜
- [ ] Deploy to Vercel, set env vars
- [ ] README quick-start verified on a clean clone
- [ ] Tag v0.1.0

## Parking Lot 🅿️
- ESP32 LED variant, e-ink display, service-alert banners, multi-board layouts.

## Lessons Learned 📝
- (Record gotchas about each agency's feed here as you discover them.)
