# transit-tracker — Specification

## Overview

A web app that aggregates **live transit departures** from NJ Transit, PATH, MTA, and Amtrak into a single normalized feed, renders a **TV/kiosk display**, and exposes a **hardware-friendly JSON feed** for a Raspberry Pi LED map.

### Problem statement

Riders and enthusiasts want an always-on, glanceable view of when the next trains leave their station(s). Existing agency apps are single-agency, interaction-heavy, and not built for passive displays or physical installations. transit-tracker unifies feeds and targets passive display (TV + LEDs).

## Functional requirements

- [ ] Fetch real-time departures from NJ Transit (GTFS-RT rail).
- [ ] Fetch real-time departures from PATH.
- [ ] Fetch real-time departures from MTA (NYC subway GTFS-RT).
- [ ] Fetch train status from Amtrak.
- [ ] Normalize all sources into a shared `Departure` shape.
- [ ] `GET /api/feed?source=&station=` returns normalized `Departure[]`.
- [ ] `/display` renders a full-screen, auto-refreshing departure board.
- [ ] Configurable station/line selection (URL params).
- [ ] Compact feed shape consumable by a Raspberry Pi LED client.

## Non-functional requirements

- [ ] TypeScript strict; no `any` in public interfaces.
- [ ] Respect upstream rate limits via caching/revalidation.
- [ ] Graceful degradation: one source failing must not break others.
- [ ] Deployable to Vercel with zero server management.
- [ ] Secrets only via env vars; never committed.

## Data model

```ts
type Agency = "njt" | "path" | "mta" | "amtrak";

type DepartureStatus = "on_time" | "delayed" | "cancelled" | "boarding" | "unknown";

interface Departure {
  agency: Agency;
  routeId: string;        // e.g. "NEC", "1", "JSQ-33"
  routeName: string;      // human label
  headsign: string;       // destination
  stationId: string;
  stationName: string;
  scheduled: string;      // ISO 8601
  expected: string;       // ISO 8601 (predicted)
  delaySeconds: number;   // expected - scheduled
  status: DepartureStatus;
  track?: string;
  color?: string;         // hex, for line branding / LED
}
```

## API / interface design

### `TransitSource` adapter interface

```ts
interface TransitSource {
  readonly agency: Agency;
  getDepartures(stationId: string): Promise<Departure[]>;
}
```

Each agency implements `TransitSource` in `src/lib/sources/`. Shared GTFS-RT decoding lives in `src/lib/gtfs/`.

### Routes

| Route | Method | Purpose |
| --- | --- | --- |
| `/api/feed` | GET | Normalized departures (`source`, `station` params) |
| `/api/health` | GET | Liveness + per-source status |
| `/display` | GET | Full-screen board UI |
| `/` | GET | Landing + station picker |

## Test plan

- **Unit:** GTFS-RT parser against recorded protobuf fixtures; delay/status derivation.
- **Unit:** each adapter maps fixtures → `Departure[]` correctly.
- **Integration:** `/api/feed` returns normalized data; one failing source is isolated.
- **Edge cases:** missing API key, upstream 5xx, empty feed, stale timestamps, cancelled trains, unknown station.

## Open questions

- [ ] PATH real-time source of record (RidePATH API vs GTFS-RT availability)?
- [ ] Amtrak feed reliability / ToS for redistribution?
- [ ] Station→LED index mapping format (JSON config committed vs env)?
