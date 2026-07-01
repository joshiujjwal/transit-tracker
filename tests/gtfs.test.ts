import { describe, it, expect } from "vitest";
import { deriveStatus } from "@/lib/gtfs";

describe("deriveStatus", () => {
  it("should return cancelled when the trip is cancelled", () => {
    expect(deriveStatus(0, true)).toBe("cancelled");
  });

  it("should return on_time when there is no delay", () => {
    expect(deriveStatus(0)).toBe("on_time");
  });

  it("should return boarding when delay is under a minute", () => {
    expect(deriveStatus(30)).toBe("boarding");
  });

  it("should return delayed when delay is a minute or more", () => {
    expect(deriveStatus(120)).toBe("delayed");
  });
});
