export type Agency = "njt" | "path" | "mta" | "amtrak";

export type DepartureStatus =
  | "on_time"
  | "delayed"
  | "cancelled"
  | "boarding"
  | "unknown";

export interface Departure {
  agency: Agency;
  routeId: string;
  routeName: string;
  headsign: string;
  stationId: string;
  stationName: string;
  scheduled: string;
  expected: string;
  delaySeconds: number;
  status: DepartureStatus;
  track?: string;
  color?: string;
}

export interface TransitSource {
  readonly agency: Agency;
  getDepartures(stationId: string): Promise<Departure[]>;
}
