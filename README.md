# transit-tracker

🚧 **Early Development** — a Vercel-hosted live transit display for NJ Transit, PATH, MTA, and Amtrak. Show real-time departures on a TV/kiosk, or drive a physical LED map with a Raspberry Pi.

## What it does

- Aggregates **live departures/arrivals** from multiple transit agencies behind one API.
- Renders a **full-screen display mode** designed for TVs and always-on kiosks.
- Exposes a compact **JSON feed** that hardware (Raspberry Pi + LED strip) can poll to light up a physical map.

## Data sources

| Source | Feed | Notes |
| --- | --- | --- |
| NJ Transit | GTFS-RT (rail) | Requires developer API key |
| PATH | PATH RidePATH / PA GTFS | Station-level real-time |
| MTA | NYC subway GTFS-RT | Requires MTA API key |
| Amtrak | Public status feed | Train-level status |

## Tech stack

- **Next.js** (App Router) + **TypeScript** (strict)
- **Tailwind CSS**
- **Vercel** hosting (Edge/Serverless routes + cron)
- **GTFS-Realtime** protobuf parsing

## Getting started

```bash
git clone https://github.com/<owner>/transit-tracker.git
cd transit-tracker
npm install
cp .env.example .env.local   # add your API keys
npm run dev                  # http://localhost:3000
```

Commands:

```bash
npm run dev     # start dev server
npm run build   # production build
npm run test    # run test suite
npm run lint    # lint
```

## Project structure

```
transit-tracker/
├── src/
│   ├── app/            # Next.js routes (UI + API)
│   ├── components/     # React components (display, board)
│   ├── lib/
│   │   ├── sources/    # One adapter per agency (NJT, PATH, MTA, Amtrak)
│   │   └── gtfs/       # Shared GTFS-Realtime helpers
│   └── types/          # Shared TypeScript types
├── tests/              # Test suite (mirrors src/)
├── hardware/rpi-led/   # Raspberry Pi + LED strip client
└── docs/               # Spec + ADRs
```

## Display & hardware

- **TV / kiosk:** open `/display` fullscreen (Phase 1).
- **Raspberry Pi + LED strip:** see [`hardware/rpi-led/README.md`](hardware/rpi-led/README.md) — polls `/api/feed` and maps departures to `rpi_ws281x` LEDs.

## Contributing

- **Red/green TDD:** write a failing test first, then implement until green. Never skip the red phase.
- **Evidence in PRs:** include test output and, for UI, a screenshot or recording. Review AI-generated diffs and PR descriptions yourself before submitting.
- **Small, focused PRs:** one concern per PR. Don't refactor unrelated code or remove existing tests.

## License

MIT
