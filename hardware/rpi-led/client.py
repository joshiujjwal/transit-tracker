"""Raspberry Pi WS2812 LED client for transit-tracker.

Polls the app's /api/feed and colors LEDs by the soonest departure per station.
Run with: sudo -E python client.py  (rpi_ws281x requires root for PWM/DMA)
"""
from __future__ import annotations

import json
import os
import time
from pathlib import Path

import requests

try:
    from rpi_ws281x import Color, PixelStrip
except ImportError:  # allows local dev without the Pi library installed
    Color = None
    PixelStrip = None

FEED_URL = os.environ.get("FEED_URL", "http://localhost:3000/api/feed")
POLL_SECONDS = int(os.environ.get("POLL_SECONDS", "30"))
LED_COUNT = int(os.environ.get("LED_COUNT", "16"))
LED_PIN = int(os.environ.get("LED_PIN", "18"))

STATUS_COLORS = {
    "on_time": (0, 180, 0),
    "boarding": (0, 120, 255),
    "delayed": (255, 140, 0),
    "cancelled": (200, 0, 0),
    "unknown": (40, 40, 40),
}


def load_mapping() -> dict[str, dict]:
    path = Path(__file__).with_name("mapping.json")
    return json.loads(path.read_text())


def fetch_departures() -> list[dict]:
    resp = requests.get(FEED_URL, timeout=10)
    resp.raise_for_status()
    data = resp.json()
    return data if isinstance(data, list) else data.get("departures", [])


def soonest_by_station(departures: list[dict]) -> dict[str, dict]:
    best: dict[str, dict] = {}
    for dep in departures:
        station = dep.get("stationId")
        if station is None:
            continue
        current = best.get(station)
        if current is None or dep.get("expected", "") < current.get("expected", ""):
            best[station] = dep
    return best


def render(strip, mapping: dict[str, dict], best: dict[str, dict]) -> None:
    for station, cfg in mapping.items():
        led = cfg.get("led")
        if led is None:
            continue
        dep = best.get(station)
        status = dep.get("status", "unknown") if dep else "unknown"
        r, g, b = STATUS_COLORS.get(status, STATUS_COLORS["unknown"])
        strip.setPixelColor(led, Color(r, g, b))
    strip.show()


def main() -> None:
    mapping = load_mapping()
    if PixelStrip is None:
        raise SystemExit("rpi_ws281x not installed. Run on a Raspberry Pi.")

    strip = PixelStrip(LED_COUNT, LED_PIN)
    strip.begin()

    while True:
        try:
            best = soonest_by_station(fetch_departures())
            render(strip, mapping, best)
        except requests.RequestException as err:
            print(f"feed error: {err}")
        time.sleep(POLL_SECONDS)


if __name__ == "__main__":
    main()
