# Smart Meter Analytics + Consumer Grievance Intelligence Platform

Frontend-only demo for the **Odisha Energy Innovation Hackathon 2027** — merges two problem
statements into one platform:

- **Smart Meter Analytics** — 30-minute consumption readings turned into patterns, segments,
  peak demand, anomaly/fault-meter detection and plain-language recommendations.
- **Consumer Grievance Intelligence** — AI-classified complaints, auto-routing, predicted
  resolution time, deadline-breach flags, duplicate/outage-cluster detection and officer
  overrides — with **dual-confirmation resolution**.

Built with **React 18 + Vite + Tailwind CSS + Recharts + react-leaflet + SheetJS (xlsx)**.
**No backend, no database, no real ML** — all data is local dummy data in `src/data/`,
accessed through `src/services/` (Promise + delay) so a real backend can replace them later.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

> **Note for locked-down machines:** if `npm install`/`npm run dev` fails with
> `ERR_DLOPEN_FAILED` on `rollup.win32-x64-msvc.node` (Windows Application Control /
> WDAC blocking native binaries), the `postinstall` script automatically falls back to
> the WASM build of Rollup (`@rollup/wasm-node`). Nothing else is required.

## Demo logins (password for all: `demo1234`)

| Role | Email |
|---|---|
| Consumer | `ramesh.p@example.com` (also `sunita.d@`, `bikash.s@`) |
| Higher Authority | `anil.m@example.com` |
| Analytics Officer | `kunal.b@example.com` |
| Grievance Agent | `farida.k@example.com` |
| Ground-Level Worker | `dilip.k@example.com` |

The login page also has **Quick demo login** buttons (one per role) and a collapsible
credentials hint. Consumers can self-register at `/register` (dummy).

## Route map

| Path | Role | Pages |
|---|---|---|
| `/` | public | Landing page |
| `/login`, `/register` | public | Auth |
| `/consumer` | consumer | Home · Consumption (Day/Week/Month) · Account · Help & Support (raise complaint, my complaints) |
| `/authority` | authority | Home (RAG, map, consumption) · Complaints (filters + export) · Analytics · Access & Roles |
| `/analytics` | analytics | Home (segments, weather) · Deep Analysis · Peak Demand · Fraud/Fault · Networking (file transfer) |
| `/grievance` | grievance | Home · Deep Complaint (clusters, override) · Assign · Networking |
| `/fieldworker` | fieldworker | Home · Location (route map) · My Work · Help (mobile-first) |

Wrong-role URLs redirect to the user's own dashboard; unknown routes → 404.

## Dual-confirmation resolution (the key demo flow)

1. **Consumer** opens a complaint in `Work done` / `Awaiting worker confirmation` state and clicks **Mark as Solved**.
2. **Ground-Level worker** opens the same complaint in `/fieldworker/work` and clicks **Mark Work Completed**.
3. Only **after both clicks** does the status become **Resolved** for the Higher Authority and
   Grievance Agent dashboards. One click alone shows *"Awaiting consumer confirmation"* /
   *"Awaiting worker confirmation"*.

State lives in `ComplaintContext` persisted to `localStorage`, so it works across logins.
**Try it:** login as `dilip.k@example.com` → `/fieldworker/work` → expand `CMP-2001` →
*Mark Work Completed* → logout → login as `ramesh.p@example.com` → `/consumer/help` →
expand `CMP-2001` → *Mark as Solved* → status flips to **Resolved**.
A **Reset demo data** option is in the navbar user menu.

## Folder guide

```
src/
  data/          dummy datasets (users, complaints, meter readings generator, areas,
                 transformers, feeders, segments, peak demand, anomalies, energy balance,
                 workers, notifications, weather, FAQs, response-time rules)
  services/      api.js (env base URL), auth-adjacent services, complaintService
                 (ComplaintContext store + localStorage), meterService, userService,
                 dashboardService — swap these for real API calls later
  context/       AuthContext, ComplaintContext, LanguageContext, NotificationContext
  components/    common/ (Button, Card, StatCard, Badge, DataTable, Modal, Toast,
                 Tabs, ExportButton, LanguageSwitcher, FileTransfer, ErrorBoundary, …)
                 layout/ (Sidebar, Navbar, DashboardLayout)
                 charts/ (Recharts wrappers + Leaflet MapView)
  features/      auth/, user/ (consumer), admin/ (authority), analytics/,
                 grievance/, fieldworker/ — pages + feature components
  i18n/          en.json + od.json (Odia) with English fallback
  utils/         formatters, export (SheetJS xlsx/csv), constants, labels
  routes/        AppRoutes.jsx (lazy-loaded, role-protected)
```

## Connecting a real backend later

Replace the bodies of the service files — the UI never touches `src/data/` directly for
complaints (it goes through `complaintService`/`ComplaintContext`) and other services
return Promises, so swapping `get/post` in `services/api.js` for `fetch`/axios calls is
enough. `VITE_API_BASE_URL` in `.env` is already wired into `api.js`.

## Assumptions

- All identities, addresses, phone numbers and IDs are fictional/masked.
- Response-time rules in `src/data/responseTimeRules.js` are plausible **samples**, not official SLAs.
- Tariff ₹7.2/kWh and all kW/₹ figures in insights are illustrative demo values.
- Weather is static dummy data; "live" consumer load is a simulated tick.
- Complaint clusters are pre-seeded demo groupings, not computed online.
- File transfer (Networking pages) is UI-only — nothing is actually sent.
- Language coverage: navigation, auth, common actions, page titles and complaint form are
  translated EN/ଓଡ଼ିଆ; deep page body copy falls back to English where Odia keys are missing.
