---
name: add-transit-source
description: Add a new transit agency adapter to transit-tracker following the TransitSource pattern and red/green TDD.
---

# Add a transit source

Use this when adding support for a new agency (or fixing an existing adapter).

## Steps

1. **Spec first.** Confirm the feed type (GTFS-RT, JSON, etc.), auth, and station identifiers. Note open questions in `docs/spec.md`.
2. **Fixture.** Record a real feed response and save it under `tests/sources/<agency>/`. Never call the live API in tests.
3. **Red.** Write a failing test asserting the fixture maps to the expected `Departure[]` (routeId, headsign, delaySeconds, status).
4. **Green.** Implement `class <Agency>Source implements TransitSource` in `src/lib/sources/<agency>.ts`. Decode via `src/lib/gtfs/` helpers. Read keys from env; throw `MissingApiKeyError` if absent.
5. **Isolate failures.** Ensure upstream errors surface as typed errors and don't break the aggregate feed.
6. **Wire up.** Register the adapter in the `/api/feed` route.
7. **Evidence.** Run `npm run test` and paste output; add sample `/api/feed` curl output to the PR.

## Checklist

- [ ] All data normalized to `Departure`
- [ ] No `any` in public interface
- [ ] Edge cases: missing key, upstream 5xx, empty feed, cancelled
- [ ] Lessons recorded in `TODO.md` if the feed had quirks
