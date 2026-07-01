import type { Departure, TransitSource } from "@/types";
import { MissingApiKeyError, deriveStatus } from "@/lib/gtfs";

/**
 * NJ Transit rail departures via GTFS-Realtime.
 *
 * NOTE: This is a Phase 1 stub. Wire the real GTFS-RT endpoint + protobuf
 * decoding in `src/lib/gtfs/`. Until then, prefer recorded fixtures in tests.
 */
export class NjTransitSource implements TransitSource {
  readonly agency = "njt" as const;

  constructor(private readonly apiKey = process.env.NJT_API_KEY) {}

  async getDepartures(stationId: string): Promise<Departure[]> {
    if (!this.apiKey) throw new MissingApiKeyError(this.agency);

    // TODO(Phase 1): fetch + decode GTFS-RT for `stationId` and map to Departure[].
    void stationId;
    void deriveStatus;
    return [];
  }
}
