# Routes & API Directory — TheSkillCorner

> **Living Catalog**: This document is the single-source-of-truth inventory for all UI routes, API endpoints, dynamic content slugs, machine-readable specifications, and URL redirects in TheSkillCorner application.
> **Maintenance Rule**: Whenever any UI page (`app/**/page.tsx`), route handler (`app/**/route.ts`), or redirect (`next.config.mjs`) is added, updated, or removed, this file **MUST** be updated in the same change.

---

## 1. UI Routes (Pages)

### 1.1 Core Marketing & Conversion Pages

Scoped within the `app/(marketing)` route group layout ([`app/(marketing)/layout.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/layout.tsx)), ensuring global conversion surfaces (Header, Footer, QuickActions, ExitIntentModal, MobileStickyBar) are encapsulated and isolated from operator tooling.

| Route | File Path | Access | Purpose & Conversion Role |
| :--- | :--- | :--- | :--- |
| `/` | [`app/(marketing)/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/page.tsx) | Public | **Homepage**: Editorial Studio narrative (Global Masthead, 01 Intent Router & Live Observed System, 02 How We Decide, 03 System Studies, 04 Put AI to Work with Money-Back Guarantee, 05 Executive Briefings & Market Radars, 06 Founder POV, 07 Open Prompt, Minimal Footer). |
| `/about` | [`app/(marketing)/about/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/about/page.tsx) | Public | **About**: Founder story, practical engineering philosophy, and 5 operating principles applied to real work. |
| `/how-it-works` | [`app/(marketing)/how-it-works/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/how-it-works/page.tsx) | Public | **Delivery Process**: Explicit 3-stage breakdown (*Audit → Build → Run*) detailing what The Skill Corner handles vs. what the client does to eliminate adoption friction. |
| `/results` | [`app/(marketing)/results/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/results/page.tsx) | Public | **Results & Scenarios**: Illustrative problem/build/anticipated outcome scenarios with transparent non-fabricated claims. |
| `/book` | [`app/(marketing)/book/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/book/page.tsx) | Public | **Audit Booking**: Top conversion rung. Package-aware evaluation routing with query parameter support (`?package=`, `?sku=`, `?offer_id=`), dynamic scoping agendas, 6-domain `PreFlightBlueprint` (Acquisition, Arbitrage, Clinic, Trades, Professional, Hospitality), and Cal.com embed. |
| `/contact` | [`app/(marketing)/contact/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/contact/page.tsx) | Public | **Quick Query & Contact**: Package-aware contact form with `?package=` param pre-filling evaluated solutions, persistent active journey banner, and sidebar booking links. |
| `/library` | [`app/(marketing)/library/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/library/page.tsx) | Public | **Explore / Library**: Useful systems, tools, and field notes. Editorial publication index + technical catalog with outcome filters and dense listings. |
| `/checklist` | [`app/(marketing)/checklist/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/checklist/page.tsx) | Public | **Lead Magnet**: Interactive Automation Opportunities Checklist covering 25 business tasks, calculating hours saved, gated by email capture. |
| `/social` | [`app/(marketing)/social/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/social/page.tsx) | Public | **Physical Business Card Landing Page**: Mobile-first landing target for NFC cards and QR codes. Features quick messaging form and `/contact.vcf` download link. |

---

### 1.2 Catalogs & Dynamic Landing Hubs

#### A. Digital Services Hub (Capabilities & Engineering Practice)
* **Hub Route**: `/digital-services` — [`app/(marketing)/digital-services/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/digital-services/page.tsx)
  * **Role**: **Digital Capabilities & Practice Hub**: Authoritative engineering directory organized across three core pillars: `01 / SYSTEMS & SOFTWARE ENGINEERING`, `02 / MARKET ACQUISITION & POSITIONING`, `03 / OPERATIONAL SCALE & INFRASTRUCTURE`, with elevated specimen cards, tech stack specifications, turnkey automation bridge to `/what-we-automate`, interactive architecture visualizer, and 4-phase engineering methodology.
* **Dynamic Route**: `/digital-services/[slug]` — [`app/(marketing)/digital-services/[slug]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/digital-services/[slug]/page.tsx)
  * **Role**: Technical capability specification detailing the operational bottleneck, interactive deep system architecture schematic (`ServiceArchitectureSchematic`), core technical capabilities, 4-phase execution methodology, concrete deliverables matrix, fit assessment, and technical FAQ.
* **Source of Truth**: [`content/digital-services.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/content/digital-services.ts)
* **Active Slugs (7 Core Pillars)**:
  1. `ai-agent-development`: Custom autonomous voice/chat AI agents & multi-step RAG workflows.
  2. `website-development`: High-performance Next.js marketing and B2B web platforms.
  3. `digital-marketing`: Search engine optimization (SEO) and generative engine optimization (GEO/AIO).
  4. `staffing`: Dedicated tech talent, vetted AI engineers, and software specialists.
  5. `documentation`: Business process documentation, Standard Operating Procedures (SOPs), and AI knowledge bases.
  6. `application-development`: Custom web and mobile software development.
  7. `rebranding`: Brand identity, visual design systems, and enterprise positioning.

#### B. Automation Services Catalog (Automation Index)
* **Hub Route**: `/what-we-automate` — [`app/(marketing)/what-we-automate/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/what-we-automate/page.tsx)
  * **Role**: **Automation Index**: Focused directory of concrete systems for communication, intake, scheduling, documents, and recurring operational work.
* **Dynamic Route**: `/what-we-automate/[slug]` — [`app/(marketing)/what-we-automate/[slug]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/what-we-automate/[slug]/page.tsx)
  * **Role**: Automation specification detailing the bottleneck, workflow pipeline, deliverables, and fit assessment.
* **Source of Truth**: [`content/services.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/content/services.ts)
* **Active Slugs (18 Canonical Automation Solutions)**:
  `ai-receptionist`, `booking-and-reminders`, `intake-and-documents`, `reviews-and-reputation`, `follow-up-automation`, `reporting-dashboards`, `inventory-and-supplier-ordering`, `client-onboarding-portals`, `dispatch-and-routing`, `invoice-and-payments`, `lead-qualification`, `social-media-automation`, `customer-win-back`, `newsletter-compiler`, `contract-automation`, `expense-matching`, `staff-scheduling`, `client-notifications`.
  *(Note: Legacy slug `feedback-and-reviews` is permanently redirected to canonical `reviews-and-reputation` via HTTP 308 permanent redirect).*

#### C. Industry Solutions Catalog (Sector Index)
* **Hub Route**: `/industries` — [`app/(marketing)/industries/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/industries/page.tsx)
  * **Role**: **Sector Index**: Systems tailored to how local businesses and professional practices operate.
* **Dynamic Route**: `/industries/[slug]` — [`app/(marketing)/industries/[slug]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/industries/[slug]/page.tsx)
  * **Role**: Sector narrative detailing the recurring week, where systems help, illustrative scenario, and prioritization.
* **Source of Truth**: [`content/industries.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/content/industries.ts)
* **Active Slugs (24 Industry Verticals)**:
  * **Local Businesses**: `retail-stores`, `restaurants`, `salons-spas`, `gyms-fitness`, `auto-repair`, `pet-grooming-boarding`, `residential-cleaning`, `boutique-retail`, `photography-studios`, `catering-services`, `landscaping-gardening`, `construction-trades`.
  * **Professional Practices**: `medical-clinics`, `dental-offices`, `law-firms`, `accounting-firms`, `real-estate`, `veterinary-clinics`, `physiotherapy-clinics`, `optometry-clinics`, `mental-health-practices`, `insurance-agencies`, `mortgage-brokerages`, `tutoring-centers`.

#### D. Newsletters & Market Intelligence Hub (Briefings)
* **Hub Route**: `/newsletters` — [`app/(marketing)/newsletters/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/newsletters/page.tsx)
  * **Role**: **Briefings Hub**: Three planned briefings with sample issues and an interest form. Nothing is being sent yet.
* **Dynamic Route**: `/newsletters/[slug]` — [`app/(marketing)/newsletters/[slug]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/newsletters/[slug]/page.tsx)
  * **Role**: Planned briefing overview, interest form, sample issue reader, and planned sources.
* **Source of Truth**: [`features/newsletters/data/newsletters.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/features/newsletters/data/newsletters.ts)
* **Planned Briefings (3, not being sent yet)**:
  1. `tech-founder-briefing`: Planned weekly briefing on AI & engineering shifts for founders and CTOs.
  2. `ontario-opportunity-monitor`: Planned daily deal radar for Ontario businesses, distressed assets, and auctions.
  3. `tender-brief`: Planned weekly digest of municipal & provincial tenders for small businesses.

#### E. Commercial Briefings & Automation Bundles Catalog
* **Hub Route**: `/briefings` — [`app/(marketing)/briefings/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/briefings/page.tsx)
  * **Role**: **Commercial Catalog & Bundle Storefront**: Full commercial hierarchy (*Single Automation $49–99/mo → Purpose-Built Bundle $99–199/mo → Vertical OS $249–499/mo → Complete Stack $999–1,999/mo → Custom / Managed From $2,500/mo + setup*). Features the 8 headline launch packages (Deal Hunter, Business Buyer OS, E-Commerce Launch, Founder Growth, Competitive Intelligence, Creator Intelligence, Personal Executive, Small Business COO), complete enterprise operating stacks, interactive role inspectors, the authoritative 20-rule "Better Paired With" expansion matrix, and 100% Money-Back Guarantee (30-day trial with full refund if not satisfied).
* **Source of Truth**: [`features/catalog/domain/bundles.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/features/catalog/domain/bundles.ts)
* **Active Catalog Modules**: 20 packages/operating stacks, 6 single briefing dispatches, and 20 cross-sell pairing rules.

---

### 1.3 Operator Dashboard (Clerk Protected)

Enforced via [`proxy.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/proxy.ts) for `/dashboard(.*)` and isolated from the marketing layout shell. Fails closed with HTTP 503 if Clerk configuration is absent in production.

| Route | File Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/dashboard` | [`app/dashboard/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/page.tsx) | Operator Auth (Clerk) | **Executive Command Center & Metrics Matrix**: System health matrix, client automation grid, draft queues, catalog status, and subsystem telemetry. |
| `/dashboard/workflows` | [`app/dashboard/workflows/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/workflows/page.tsx) | Operator Auth (Clerk) | **Feature Workflows & Trigger Console**: Manually trigger and observe scheduler ticks, inbound SMS simulation, lead webhook pipeline, hardware SMS relay HMAC ingest, Second Brain RAG & IAM registry, catalog integrity audits, and live telemetry matrix. |
| `/dashboard/catalog` | [`app/dashboard/catalog/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/catalog/page.tsx) | Operator Auth (Clerk) | Unified catalog control plane: view, filter, and audit status, pricing, and visibility of all 34 canonical offerings. |
| `/dashboard/newsletters` | [`app/dashboard/newsletters/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/newsletters/page.tsx) | Operator Auth (Clerk) | Newsletter operations control plane: manage subscribers, publication cadence, AI compilation schedules, and issue counts. |
| `/dashboard/newsletters/[slug]` | [`app/dashboard/newsletters/[slug]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/newsletters/[slug]/page.tsx) | Operator Auth (Clerk) | Single newsletter management: compile new AI drafts, review takeaways, edit markdown body, and approve/publish editions. |
| `/dashboard/flows` | [`app/dashboard/flows/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/flows/page.tsx) | Operator Auth (Clerk) | Manage and toggle client-specific agentic automation flows and recipe triggers. |
| `/dashboard/drafts` | [`app/dashboard/drafts/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/dashboard/drafts/page.tsx) | Operator Auth (Clerk) | Human-in-the-loop review queue to approve, edit, or reject AI-drafted customer outbound SMS/messages with multi-workspace switching. |

---

### 1.4 Operator Authentication Routes

| Route | File Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/sign-in` | [`app/(auth)/sign-in/[[...sign-in]]/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(auth)/sign-in/[[...sign-in]]/page.tsx) | Public / Operator | **Operator Sign In**: Branded authentication portal embedding Clerk `<SignIn />` in production, neutral unavailable screen when Clerk keys are unconfigured in production, or granting local dev operator session only when `NODE_ENV === "development"` and `ALLOW_DEV_OPERATOR_AUTH === "true"`. |
| `/login` | [`app/login/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/login/page.tsx) | Public | Redirects directly to `/sign-in`. |

---

### 1.5 Internal Review & Developer Tools

| Route | File Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/dev/components` | [`app/(dev)/dev/components/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(dev)/dev/components/page.tsx) | Developer (`noindex`) | Live component gallery rendering all design tokens, buttons, accordions, and cards at 1:1 scale for design audits. |

---

### 1.6 Legal Pages

| Route | File Path | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `/legal/privacy` | [`app/(marketing)/legal/privacy/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/legal/privacy/page.tsx) | Public | Privacy policy and PIPEDA/PHIPA compliance guidelines. |
| `/legal/terms` | [`app/(marketing)/legal/terms/page.tsx`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/(marketing)/legal/terms/page.tsx) | Public | Standard terms of service and delivery parameters. |

---

## 2. Public & Edge API Endpoints

| Endpoint | Method | File Path | Auth / Security | Description |
| :--- | :--- | :--- | :--- | :--- |
| `/api/lead` | `POST` | [`app/api/lead/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/lead/route.ts) | Rate limited (10 req/min) + Honeypot check + Zod validation + 32KB payload limit | Validates inbound lead submissions from forms and interactive demonstration architecture requests (including typed `journey_context`). Throttles bot abuse with 429 Retry-After without logging PII. Delivers to `LEAD_WEBHOOK_URL` (Zapier, Make, n8n) with timeouts and error shielding, stripping unrecognised client fields. |
| `/api/newsletter/subscribe` | `POST` | [`app/api/newsletter/subscribe/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/newsletter/subscribe/route.ts) | Rate limited (10 req/min) + Honeypot drop + Zod validation + 32KB payload limit | Registers interest in a planned briefing by forwarding the email address to the lead webhook (no subscription, confirmation email, or issue is sent): validates publication slugs, throttles abusive submissions with 429 Retry-After, enforces 503 fail-closed in production if webhook URL is absent, returns 502 on upstream timeout/failure, emits PII-scrubbed audit logs with stable reason codes, and returns success only on 2xx webhook delivery. |
| `/api/inbound` | `POST` | [`app/api/inbound/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/inbound/route.ts) | Twilio signature (`x-twilio-signature`) + Fail-closed in prod | Inbound Twilio webhook for SMS replies. Fails closed in production if token is absent, parses customer intent, handles opt-outs ("STOP"), triggers AI draft generation, and replies with empty TwiML. |
| `/api/cron` | `GET` | [`app/api/cron/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/cron/route.ts) | Bearer Secret (`CRON_SECRET`) | Scheduled runner tick pinged by Vercel Cron. Executes scheduled automation cycles across all active clients. |
| `/api/v1/relay` | `POST` | [`app/api/v1/relay/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/v1/relay/route.ts) | HMAC-SHA256 signature + distributed atomic nonce replay protection (300s TTL) | Hardware SMS relay gateway for Android SMS capture devices. Validates hardware cryptographic signatures, rejects replayed nonces atomically via Postgres check-and-set, sanitizes email headers/subjects, and forwards to delivery adapters with zero message-body persistence. |
| `/api/catalogue` (alias: `/api/catalog`) | `GET` | [`app/api/catalogue/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/catalogue/route.ts) | Database machine key auth (`Authorization: Bearer <key>`, `x-api-key`, or `?key=`) matching `second_brain_security.authenticate_agent` | Self-documenting public endpoint & route catalog. Authenticates machine identities against database credentials, exposing all public UI routes, dynamic hubs, public APIs, machine-readable documents, and permanent redirects. Supports `?type=`, `?expand=slugs`, and `?format=openapi`. |

---

## 3. Internal Agent IAM & Automation OS APIs (`/api/internal/v1/...`)

All internal endpoints require authentication via Bearer token (`Authorization: Bearer <key_id>.<secret>`) or `x-api-key`, enforced by the Second Brain database-native IAM system ([`authenticateAgent`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/lib/second-brain/auth/authenticate.ts) and [`authorize`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/lib/second-brain/auth/authorize.ts)). All endpoints utilize the standardized [`withAgentApi`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/lib/second-brain/auth/withAgentApi.ts) wrapper with strict `.strict()` Zod schema validation and error shielding.

| Endpoint | Method | File Path | Required Action | Description |
| :--- | :--- | :--- | :--- | :--- |
| `/api/internal/v1/endpoints` | `GET` | [`app/api/internal/v1/endpoints/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/endpoints/route.ts) | `meta.endpoints.read` | Self-documenting introspection catalog and dynamic OpenAPI 3.0 export. Returns only the endpoints the caller is authorized to execute. |
| `/api/internal/v1/context/search` | `POST` | [`app/api/internal/v1/context/search/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/context/search/route.ts) | `context.read` | Canonical context & RAG engine. Validated with strict schema. Resolves high-level domains and keywords to authoritative Notion/Drive documents, playbooks, and guidelines. |
| `/api/internal/v1/automations/status` | `GET` | [`app/api/internal/v1/automations/status/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/status/route.ts) | `automation.status.read` | Real-time health check returning active claim count, queue backlog, and cycle states. |
| `/api/internal/v1/automations/due-jobs` | `GET` | [`app/api/internal/v1/automations/due-jobs/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/due-jobs/route.ts) | `automation.evaluate` | Evaluates all scheduled jobs and returns due jobs ordered by priority and execution policy. |
| `/api/internal/v1/automations/jobs/[key]` | `GET` | [`app/api/internal/v1/automations/jobs/[key]/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/jobs/[key]/route.ts) | `automation.read` | Loads job configuration, execution budget limits, prompts, and declared targets for a given automation key. |
| `/api/internal/v1/automations/occurrences/ensure` | `POST` | [`app/api/internal/v1/automations/occurrences/ensure/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/occurrences/ensure/route.ts) | `automation.occurrence.write` | Validated with strict schema. Idempotently creates or returns an occurrence slot record for a scheduled job run. |
| `/api/internal/v1/automations/claims/acquire` | `POST` | [`app/api/internal/v1/automations/claims/acquire/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/claims/acquire/route.ts) | `automation.claim.acquire` | Validated with strict schema. Atomically acquires a timed lease claim on an occurrence to prevent duplicate concurrent runs. |
| `/api/internal/v1/automations/claims/release` | `POST` | [`app/api/internal/v1/automations/claims/release/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/claims/release/route.ts) | `automation.claim.release` | Validated with strict schema. Releases an active execution lease claim when execution finishes or aborts. |
| `/api/internal/v1/automations/attempts/start` | `POST` | [`app/api/internal/v1/automations/attempts/start/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/attempts/start/route.ts) | `automation.attempt.write` | Validated with strict schema. Logs the start timestamp and sequence number of a job execution attempt. |
| `/api/internal/v1/automations/attempts/finish` | `POST` | [`app/api/internal/v1/automations/attempts/finish/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/attempts/finish/route.ts) | `automation.attempt.write` | Validated with strict schema. Records completion status (`succeeded`, `failed`, `deferred`), scheduler disposition, and execution duration. |
| `/api/internal/v1/automations/cycles/upsert` | `POST` | [`app/api/internal/v1/automations/cycles/upsert/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/api/internal/v1/automations/cycles/upsert/route.ts) | `automation.cycle.write` | Validated with strict schema. Upserts runner batch cycle summaries, jobs evaluated, and batch metrics without raw body pass-through. |

---

## 4. Machine-Readable & Document Route Handlers

| Route | File Path | Format | Purpose |
| :--- | :--- | :--- | :--- |
| `/llms.txt` | [`app/llms.txt/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/llms.txt/route.ts) | `text/plain` | Conforms to `llmstxt.org` specification. Compact summary of services, canonical turnkey packages, 30-day money-back guarantee, and canonical pricing anchors for LLMs (Perplexity, ChatGPT, Claude). |
| `/llms-full.txt` | [`app/llms-full.txt/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/llms-full.txt/route.ts) | `text/plain` | Full-depth textual catalog export of canonical operating systems, AI workers, delivery frameworks, and SOPs for LLM retrieval and ingestion. |
| `/pricing.md` | [`app/pricing.md/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/pricing.md/route.ts) | `text/plain` | Dynamic markdown pricing sheet for autonomous AI buying agents, derived from canonical offers and 30-day refund guarantee policy. |
| `/contact.vcf` | [`app/contact.vcf/route.ts`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/app/contact.vcf/route.ts) | `text/vcard` | Downloadable organization vCard 3.0 (`X-ABShowAs:COMPANY`) linked from `/social` for saving the company contact to phones. |

---

## 5. URL Redirects ([`next.config.mjs`](file:///Users/tejindersingh/dev/projects/TheSkillCorner/next.config.mjs))

Maintained for URL stability and legacy link preservation (permanent redirects, HTTP 308):
* `/services` $\rightarrow$ `/what-we-automate`
* `/services/:slug` $\rightarrow$ `/what-we-automate/:slug`
* `/for` $\rightarrow$ `/industries`
* `/for/:slug` $\rightarrow$ `/industries/:slug`
* `/industry` $\rightarrow$ `/industries`
* `/industry/:slug` $\rightarrow$ `/industries/:slug`
* `/privacy` $\rightarrow$ `/legal/privacy`
* `/terms` $\rightarrow$ `/legal/terms`
* `/what-we-automate/feedback-and-reviews` $\rightarrow$ `/what-we-automate/reviews-and-reputation`
