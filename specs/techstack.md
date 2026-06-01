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

| Category | Source |
|---|---|
| Weather alerts | Met Éireann CAP Alert feed (XML/RSS) |
| Road closures | Dublin City Council open data portal |
| Traffic incidents | Transport Infrastructure Ireland (TII) API |
| Public events | Dublin.ie events RSS / scraping where no API exists |
| Emergency notices | Garda, DFB, and council social/news RSS feeds |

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
