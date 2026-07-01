import type { DepartureStatus } from "@/types";

export class MissingApiKeyError extends Error {
  constructor(agency: string) {
    super(`Missing API key for agency: ${agency}`);
    this.name = "MissingApiKeyError";
  }
}

export class UpstreamError extends Error {
  constructor(agency: string, status: number) {
    super(`Upstream ${agency} responded with status ${status}`);
    this.name = "UpstreamError";
  }
}

export const deriveStatus = (delaySeconds: number, cancelled = false): DepartureStatus => {
  if (cancelled) return "cancelled";
  if (delaySeconds <= 0) return "on_time";
  if (delaySeconds < 60) return "boarding";
  return "delayed";
};
