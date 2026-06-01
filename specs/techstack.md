# Tech Stack

## Frontend

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15** (App Router) | SSR + static generation; great for SEO and first-paint speed |
| Language | **TypeScript** | Type safety across data models from varied external APIs |
| Styling | **Tailwind CSS** | Utility-first; fast iteration on dashboard layouts |
| Map | **Leaflet** via `react-leaflet` | Lightweight, open-source; no API key needed for base tiles |
| State / data fetching | **TanStack Query** | Polling, caching, and background refresh for live data |
| Charts | **Recharts** | Simple, composable; sufficient for alert timelines |

## Backend / API

| Layer | Choice | Rationale |
|---|---|---|
| Runtime | **Node.js** (Next.js API Routes) | Co-located with frontend; no separate server to deploy |
| Data aggregation | **Scheduled fetch jobs** via Vercel Cron or a lightweight worker | Pull from source APIs on a fixed interval and cache results |
| Caching | **Redis (Upstash)** | Serverless-friendly; avoids hammering upstream sources |

## Data Sources

All endpoints below were live-tested on 2026-06-01.

### Free — no API key

| Category | Endpoint | What it returns | Notes |
|---|---|---|---|
| Weather (current) | `https://api.open-meteo.com/v1/forecast?latitude=53.3498&longitude=-6.2603&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,precipitation&timezone=Europe/Dublin` | Temp, feels-like, wind, humidity, WMO condition code | Revalidate every 10 min; no auth needed |
| Weather (observations) | `https://prodapi.metweb.ie/observations/dublin/today` | Hourly readings from Dublin Airport (temp, wind, rain, pressure) | Unofficial Met Éireann endpoint; no auth needed |
| Rail (live departures) | `https://api.irishrail.ie/realtime/realtime.asmx/getStationDataByCodeXML?StationCode={CODE}` | Live arrivals/departures, delays, status per station | Free XML API; useful station codes: `CNLLY` (Connolly), `PERSE` (Pearse), `HSTON` (Heuston) |
| News / emergency | `https://www.thejournal.ie/feed/` | Dublin news RSS — surface incidents, protests, emergencies | Parse with an XML parser; filter by Dublin keywords |

### Free tier — API key required

| Category | Provider | Endpoint base | Free tier | Sign-up |
|---|---|---|---|---|
| Bus / Luas / DART (real-time) | NTA GTFS-RT | `https://api.nationaltransport.ie/gtfsr/v2/TripUpdates` | Free | [data.gov.ie developer portal](https://developer.nationaltransport.ie) |
| Traffic incidents | TomTom | `https://api.tomtom.com/traffic/services/5/incidentDetails` | 2,500 req/day | [developer.tomtom.com](https://developer.tomtom.com) |
| Traffic incidents | HERE | `https://data.traffic.hereapi.com/v7/incidents` | 250,000 req/month | [developer.here.com](https://developer.here.com) |
| Events | Ticketmaster Discovery | `https://app.ticketmaster.com/discovery/v2/events.json` | Free | [developer.ticketmaster.com](https://developer.ticketmaster.com) |

**Recommendation:** start with TomTom for traffic (generous free tier, simple bbox query covers all of Dublin with one request).

### Not publicly available (as of testing)

| Source | Status |
|---|---|
| Met Éireann CAP warning feed (Status Yellow/Orange/Red) | XML path returns 404; endpoint has moved — needs further investigation |
| Dublin City Council real-time road works | Only static historical CSV exports available via Smart Dublin |
| Fingal road closures (ArcGIS) | Endpoint responds but returns 0 features |
| Dublin Bus real-time (standalone) | Covered by NTA GTFS-RT above |

## Infrastructure

| Concern | Choice |
|---|---|
| Hosting | **Vercel** — zero-config Next.js deployment |
| Database | **Postgres (Supabase)** — stores normalised alerts with history |
| Auth (optional) | None for v1; alert data is public |
| Monitoring | **Sentry** for error tracking; Vercel Analytics for usage |

## Local Development

```
Node >= 20
pnpm (package manager)
Docker (for local Postgres / Redis)
```
