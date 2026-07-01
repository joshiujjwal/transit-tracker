# Raspberry Pi LED Map Client

Drives a WS2812 (NeoPixel) LED strip from transit-tracker's `/api/feed`, lighting up stations/lines based on live departures.

## Parts list

| Part | Notes |
| --- | --- |
| Raspberry Pi (any with GPIO) | Pi Zero 2 W is plenty |
| WS2812B / WS2811 LED strip | One LED per mapped station |
| 5V power supply | Sized for your LED count (~60mA/LED at full white) |
| 74AHCT125 level shifter | Shifts Pi 3.3V → 5V data (recommended) |
| Jumper wires | Data on GPIO18 (PWM) by default |

## Wiring (default)

- LED data ← GPIO18 (pin 12), through the level shifter.
- LED GND ↔ Pi GND ↔ PSU GND (common ground).
- LED 5V ← external 5V PSU (do **not** power a long strip from the Pi).

## Setup

```bash
cd hardware/rpi-led
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

export FEED_URL="https://<your-app>.vercel.app/api/feed?source=njt&station=NY"
sudo -E python client.py   # rpi_ws281x needs root for PWM/DMA
```

## Station → LED mapping

Edit `mapping.json`: map each `stationId` (and optional route) to an LED index. The client polls the feed, then colors each mapped LED by the soonest departure's status/line color.
