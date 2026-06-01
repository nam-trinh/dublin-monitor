# Roadmap

## Phase 1 — Foundation (Weeks 1–2)

Goal: working skeleton with at least one live data source.

- [ ] Scaffold Next.js 15 project with TypeScript and Tailwind
- [ ] Set up local Postgres and Redis via Docker Compose
- [ ] Implement Met Éireann CAP alert ingestion (weather warnings)
- [ ] Basic dashboard UI: alert cards sorted by severity and recency
- [ ] Deploy to Vercel; confirm live data appears in production

## Phase 2 — Core Data Sources (Weeks 3–5)

Goal: the dashboard covers the main categories users care about.

- [ ] Ingest Dublin City Council road closure data
- [ ] Ingest TII traffic incident feed
- [ ] Ingest public events from Dublin.ie RSS
- [ ] Normalise all sources into a shared `Alert` schema in Postgres
- [ ] Add severity badge system (Info / Warning / Critical)
- [ ] Add category filter bar (Weather / Traffic / Events / Emergency)

## Phase 3 — Map View (Weeks 6–7)

Goal: users can see alerts geographically.

- [ ] Embed Leaflet map with Dublin bounding box
- [ ] Pin alerts with location data on the map
- [ ] Clicking a pin opens the alert detail panel
- [ ] Mobile-responsive split layout (map + list)

## Phase 4 — Alerts & Polish (Weeks 8–9)

Goal: users can stay informed passively.

- [ ] Push notification opt-in (Web Push API) for high-severity alerts
- [ ] Alert history view (past 7 days)
- [ ] Search and free-text filter
- [ ] Accessibility audit (WCAG AA)
- [ ] Performance pass: Lighthouse score ≥ 90 on mobile

## Phase 5 — Hardening & Launch (Week 10)

Goal: production-ready and maintainable.

- [ ] Sentry error tracking wired up
- [ ] Automated staleness detection (alert if a source feed goes silent)
- [ ] README and deployment runbook
- [ ] Public launch

## Backlog (Post-launch)

- Email digest (daily summary of major alerts)
- Dublin Bus / DART real-time disruptions
- Irish language support
- Embeddable alert widget for third-party sites
- Council area filter (Dublin 1–24 postal zones)
