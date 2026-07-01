---
applyTo: "src/lib/sources/**"
---

# Transit source adapters

- Each file implements one agency's `TransitSource` (`getDepartures(stationId)`).
- Return normalized `Departure[]`; never leak agency-specific shapes upward.
- Decode GTFS-Realtime via helpers in `src/lib/gtfs/`, not ad-hoc parsing here.
- Read keys from env (`process.env.*`); throw a typed error if missing.
- Never call the live API in tests — add a recorded fixture under `tests/sources/`.
- Handle upstream failure gracefully so one agency can't break the aggregate feed.
