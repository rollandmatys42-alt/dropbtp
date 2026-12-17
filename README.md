# DropBTP — La référence des travaux et de l'artisanat (FR/EN SaaS)

## Project Overview
- **Name**: DropBTP
- **Goal**: Become *the reference* marketplace connecting individuals who need home-service
  professionals (plumbers, electricians, masons, painters, roofers, carpenters…) with vetted
  artisans. Clients post job requests for free; artisans pay only to unlock **qualified**
  leads they're genuinely interested in, message the client directly, and send an online
  quote (devis) for acceptance — no middleman, no forced long-term contracts.
- **Differentiators vs. competitors** (Habitatpresto, Quotatis, IZI by EDF, Travaux.com — all
  of which suffer from dead/unreachable leads, forced 6-month commitments, leads resold to
  many pros at once, and opaque billing): every lead here is capped to **max 3 artisans**,
  there is **no subscription lock-in** (pay-as-you-go credits), built-in **messaging** and
  **online quoting** happen in the same dashboard, and admin can **qualify/reject** leads
  before they ever cost an artisan a credit.

## URLs
- **GitHub**: https://github.com/rollandmatys42-alt/dropbtp
- **Local sandbox preview**: started via PM2 + `wrangler pages dev`, see Deployment section.
- **Production (Cloudflare Pages)**: not yet deployed — pending the user's choice between
  `cf-byok-deploy` (deploy to the user's own Cloudflare account) and `gsk-hosted-deploy`
  (Genspark-managed hosting). Ask before the next deploy.

## Currently Completed Features
- **Bilingual (FR/EN)** marketplace homepage with trade filters, single-file vanilla-JS SPA.
- **Secure authentication**: passwords hashed with PBKDF2 (100k iterations, SHA-256, 256-bit,
  per-user random salt) via Web Crypto — replaces the previous plaintext comparison.
- **Lead marketplace**: clients post free job requests; contact details are hidden
  (`*** (Débloquer / Unlock)`) until an artisan spends credits to unlock a given lead;
  capped at `max_artisans` (default 3) unlocks per lead.
- **Credit system**: artisans get a 20-credit welcome bonus on signup, can buy credit packs,
  credits are deducted per unlock and logged in `credit_transactions`.
- **Internal messaging**: a conversation is automatically created between client and artisan
  the moment a lead is unlocked; polling-based chat UI (no WebSockets, Workers-compatible),
  unread badges in the header/conversation list.
- **Online quotes (devis)**: artisans build a line-item quote directly from their dashboard
  (designation / quantity / unit price), HT/TTC totals computed server-side (10% TVA
  default), sent to the client who can Accept or Refuse it from their own dashboard.
  Accepted quotes are the natural "deal closed" signal, entirely in-app.
  - **⚠️ Not yet wired to real payment** — accepting a quote records status only, it does
    not process any money transfer between client and artisan (expected: they settle
    payment for the actual work off-platform, as with all French lead-gen competitors).
- **Artisan self-service profile & portfolio**: bio, hourly rate, years of experience,
  company info editable from the dashboard; job-site photo/video portfolio management
  (add by URL / delete) surfaced on a public artisan profile endpoint
  (`/api/artisans/:id/public`).
- **Admin / Super Admin dashboard**: global KPIs (revenue, leads, unlocks, artisans),
  lead qualification workflow (qualify & set credit price / close), artisan verification,
  full visibility and a **kill switch + purge button** for the demo-lead system.
- **Ethically-labeled demo/example leads** ("buzz" requirement, done honestly): a daily
  "lazy cron" (`ensureDailyDemoLeads`, piggy-backing on normal homepage traffic since
  Cloudflare Pages hosted deploy doesn't support scheduled `triggers`) auto-generates
  10–12 **clearly marked `[EXEMPLE]`** listings per day across all trades, to keep the
  marketplace visibly active for visiting artisans.
  - **These are NEVER real clients.** They carry `is_demo = 1` in the DB, display a
    diagonal-striped **"EXEMPLE" badge** plus an explicit disclaimer in the UI, use
    `@exemple-demo.invalid` contact emails, and are **hard-blocked server-side** from ever
    being unlocked with real credits (`403 Forbidden` if attempted). This was a deliberate
    policy decision: real buzz should come from real leads and real marketing, not from
    deceiving paying professionals into thinking a fake listing is a real customer.
  - Old demo leads are purged automatically after 21 days; admin can disable the whole
    system or purge immediately at any time.

## Summary of Functional API Routes
| Route | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Health check |
| `/api/auth/register` | POST | Create client/artisan account (hashed password) |
| `/api/auth/login` | POST | Login (verifies hashed password) |
| `/api/users/:id` | GET | Public-safe user fields |
| `/api/users/:id/profile` | PATCH | Artisan self-service profile update |
| `/api/artisans/:id/public` | GET | Public artisan profile + portfolio |
| `/api/artisan/:id/portfolio` | GET/POST | List/add portfolio media |
| `/api/artisan/portfolio/:mediaId` | DELETE | Remove portfolio item |
| `/api/leads` | GET/POST | Browse marketplace / post a new job request |
| `/api/leads/:id` | GET | Lead detail (contact gated by unlock) |
| `/api/leads/:id/unlock` | POST | Spend credits to unlock a lead (blocks demo leads) |
| `/api/unlocks/:id` | PATCH | Update unlock status (quoted/won/lost) |
| `/api/conversations` | GET | List conversations for a user |
| `/api/conversations/:id/messages` | GET/POST | Read/send chat messages |
| `/api/conversations/:id/read` | POST | Mark messages read |
| `/api/quotes` | GET/POST | List / create a devis |
| `/api/quotes/:id` | PATCH | Client accepts/refuses a devis |
| `/api/artisan/:id/dashboard` | GET | Unlocks, transactions, quotes |
| `/api/artisan/:id/credits` | POST | Buy a credit pack |
| `/api/client/:id/dashboard` | GET | Client's leads + received quotes |
| `/api/admin/dashboard` | GET | Global stats incl. demo-lead counters |
| `/api/admin/leads/:id` | PATCH/DELETE | Qualify/close/delete a lead |
| `/api/admin/users/:id/verify` | PATCH | Verify an artisan |
| `/api/admin/settings/demo` | PATCH | Toggle demo-lead generator / daily target |
| `/api/admin/settings/demo/purge` | POST | Delete all demo leads immediately |

## Not Yet Implemented (Recommended Next Steps)
1. **Real payment processing** (Stripe) for credit packs and quote settlement — currently
   purchases are simulated (credits added directly, no actual charge).
2. **File upload to R2** for portfolio photos/videos and profile avatar/cover — currently
   artisans paste a media URL; wiring a real upload endpoint (R2 bucket binding) would
   remove that friction.
3. **Geolocation-based lead filtering** (geocode city/postal code, haversine radius filter)
   so artisans only see leads within their service area.
4. **Session/cookie-based auth** — current auth returns the user object to the client and
   trusts `localStorage`/request body `user_id`/`artisan_id` fields; moving to signed,
   httpOnly session cookies plus server-side `requireAuth` middleware would close an
   impersonation gap before this goes to real production traffic with real money.
5. **SIRET/business registration verification** for the "Vérifié" badge (currently a manual
   admin toggle with no real-world check).
6. Email/SMS notifications (new lead match, new message, quote received).
7. Automated tests (currently manual curl smoke-testing only).
8. A real lead-acquisition strategy (SEO content, partnerships) to grow genuine lead volume
   over time — the demo-lead system is explicitly a stop-gap for visual activity, not a
   substitute for real client flow.

## Data Architecture
- **Storage**: Cloudflare D1 (SQLite), binding `DB`, database name `dropbtp-production`.
- **Tables**: `users` (role client/artisan/admin, hashed `password_hash`, credits, bio,
  portfolio-adjacent profile fields), `leads` (bilingual title/description, trade, budget,
  status pending_review/qualified/closed, `is_demo` flag), `lead_unlocks` (credit spend +
  per-lead status), `credit_transactions` (purchase/spend/bonus ledger), `portfolio_media`
  (artisan photos/videos), `conversations` + `messages` (internal chat), `quotes` (line
  items as JSON, HT/TTC, status draft/sent/accepted/refused/expired), `settings` (key/value,
  used for the demo-lead lazy-cron lock).
- **Migrations**: `migrations/0001_initial_schema.sql` (base schema) +
  `migrations/0002_feature_upgrade.sql` (messaging, quotes, portfolio, profile fields,
  demo-lead flag, settings table).

## User Guide
1. Visit the homepage — browse qualified leads by trade, or click **"Publier une annonce
   travaux"** to post a free job request (as a client).
2. Use the demo quick-login buttons in the top bar to try each role instantly:
   **Super Admin**, **Artisan (Marc)**, **Client (Jean)** — password for all is `demo1234`.
3. As an **artisan**: unlock a lead with credits → a conversation with the client opens
   automatically → message them → build and send a quote from the dashboard → track its
   status. Manage your public profile (bio, rate, experience) and portfolio photos/videos
   from the same dashboard.
4. As a **client**: track your posted requests, read/reply to artisan messages, and
   accept/refuse quotes you receive.
5. As **admin**: qualify or close incoming leads, set their credit price, verify artisans,
   and monitor/control the example-listing generator (toggle on/off, purge instantly).

## Deployment
- **Platform**: Cloudflare Pages (Hono + D1), via Vite build (`@hono/vite-build/cloudflare-pages`).
- **Status**: ✅ Running locally in the sandbox (PM2 + `wrangler pages dev --local`).
  ❌ Not yet deployed to a public Cloudflare Pages URL — **next required step: the user must
  choose between `cf-byok-deploy` (own Cloudflare account) and `gsk-hosted-deploy`
  (Genspark-managed hosting)** before a production deploy can proceed.
- **Tech Stack**: Hono 4 + TypeScript (single-file backend `src/index.tsx`), vanilla JS SPA
  frontend (`public/static/app.js`), Tailwind CDN, Cloudflare D1, PM2 for local dev.
- **Admin/demo accounts** (local dev only — change before any real production use):
  `admin@dropbtp.com`, `artisan@dropbtp.com`, `elec@dropbtp.com`, `client@dropbtp.com`,
  all with password `demo1234`.
- **Last Updated**: 2026-12-17
