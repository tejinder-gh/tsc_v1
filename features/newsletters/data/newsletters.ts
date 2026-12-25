import type { Newsletter } from "../domain/types";

/**
 * These are PLANNED briefings. No code in this repo collects sources, compiles issues, or
 * sends them, and nothing has been sent. Every issue below is a sample.
 * Do not add subscriber counts, publish dates, or "verified" wording until they are measured.
 */
export const CANONICAL_NEWSLETTERS: readonly Newsletter[] = [
  {
    id: "tech-founder-briefing",
    slug: "tech-founder-briefing",
    name: "Tech Founder Briefing",
    tagline: "Planned weekly briefing on practical AI and engineering shifts.",
    description:
      "A planned weekly briefing on practical agent architectures, model releases, and production engineering playbooks. It is not being sent yet. You can read sample issues and register your interest.",
    topic: "Applied AI, Agent Architectures & Technical Entrepreneurship",
    audience: "Technical founders, CTOs, engineering leads, and software operators",
    categories: ["ai", "engineering", "startups"],
    tags: ["agents", "llm-ops", "architecture", "playbooks"],
    generationMode: "ai",
    cadence: "weekly",
    deliveryChannel: "all",
    subscriptionModel: "free",
    priceDisplay: "Free",
    editorialOwner: "The Skill Corner Engineering",
    sourceInputs: [
      "ArXiv applied AI papers",
      "Model release documentation",
      "Production post-mortems",
      "GitHub trending autonomous systems",
    ],
    status: "draft",
    visibility: "public",
    sampleIssueSnippet:
      "How to design deterministic agent harness layers that prevent hallucination in production workflows without sacrificing speed.",
    issues: [
      {
        id: "tfb-001",
        newsletterSlug: "tech-founder-briefing",
        issueNumber: 1,
        title: "Production Agent Harnesses & In-Memory RAG: What Changed in Q3",
        slug: "production-agent-harnesses-q3",
        summary:
          "The case for constrained state machines, deterministic ranking, and strict token-budget limits over open-ended multi-agent frameworks.",
        keyTakeaways: [
          "State machines are easier to predict and test than free-form loop orchestrators",
          "In-memory deterministic ranking can replace external vector search for small catalogs",
          "Hard input allowlisting is a strong first defense against prompt injection in tool-calling agents",
        ],
        contentMarkdown: `## The Shift Toward Constrained Determinism

General-purpose autonomous agent frameworks are quick to start with, but they can fail in ways that are hard to predict. This sample issue looks at simpler, more constrained designs.

### 1. State Machines over Open-Ended Autonomy
Rather than permitting agents to execute unrestricted tool selection loops, robust architectures enforce finite-state transitions. Each phase (Ingest -> Validate -> Plan -> Execute -> Audit) must satisfy explicit invariants before state mutations occur.

### 2. In-Memory Catalog Ranking
For small datasets, an external vector database adds network latency, operational overhead, and an index to keep in sync. In-memory deterministic scoring—evaluating exact intent matches, category hierarchies, and hard constraints—keeps lookups local and removes that extra point of failure.

### 3. Verification Gates as First-Class Citizens
Every LLM generation step should be guarded by a strict schema validator. If an output fails schema validation, the system drops to a deterministic fallback rather than retrying blindly.`,
        generatedBy: "ai",
        status: "draft",
        isSample: true,
      },
      {
        id: "tfb-002",
        newsletterSlug: "tech-founder-briefing",
        issueNumber: 2,
        title: "Database-Native IAM for Background Agents",
        slug: "database-native-iam-agents",
        summary:
          "Implementing fine-grained Postgres row-level security and service-role principal separation for headless background workers.",
        keyTakeaways: [
          "Separate web frontend credentials from automation engine credentials",
          "Use Security Definer functions with immutable search paths",
          "Log caller principals on all internal audit tables",
        ],
        contentMarkdown: `## Securing Autonomous Background Execution

When background workers and relay services interact with core databases, traditional shared application connection pools present a severe privilege escalation risk.

### Principle of Least Privilege for Agents
Headless agents should never hold broad table permissions. By defining dedicated Postgres roles with scoped execution grants on security-definer procedures, the database engine itself enforces the security boundary regardless of LLM output.`,
        generatedBy: "ai",
        status: "draft",
        isSample: true,
      },
    ],
  },
  {
    id: "ontario-opportunity-monitor",
    slug: "ontario-opportunity-monitor",
    name: "Ontario Opportunity Monitor",
    tagline: "Planned daily deal radar for Ontario businesses, distressed assets, and auctions.",
    description:
      "A planned daily shortlist of Ontario businesses for sale, commercial property auctions, and bankruptcy notices. It is not being sent yet. You can read a sample issue and register your interest.",
    topic: "Business Acquisitions, Commercial Assets & Ontario Dealflow",
    audience: "Business buyers, acquisition entrepreneurs, search funds, and local investors",
    categories: ["acquisitions", "investing", "business"],
    tags: ["dealflow", "ontario", "mergers", "auctions"],
    generationMode: "hybrid",
    cadence: "daily",
    deliveryChannel: "all",
    subscriptionModel: "freemium",
    priceDisplay: "Free tier / C$49 mo for pro",
    editorialOwner: "The Skill Corner Market Intelligence",
    sourceInputs: [
      "Ontario Business Registry filings",
      "Trustee bankruptcy notices",
      "Municipal surplus auctions",
      "Commercial real estate listings",
    ],
    status: "draft",
    visibility: "public",
    sampleIssueSnippet:
      "Sample format: a business looking for a new owner, plus equipment auctions. The listings are invented.",
    issues: [
      {
        id: "oom-001",
        newsletterSlug: "ontario-opportunity-monitor",
        issueNumber: 1,
        title: "Sample Radar: Two Businesses and an Equipment Auction",
        slug: "daily-radar-southwestern-ontario",
        summary:
          "A made-up issue that shows the planned format: two businesses for sale and one equipment auction. None of these listings are real.",
        keyTakeaways: [
          "Example listing: plumbing contractor, owner retiring, commercial service contracts",
          "Example listing: specialty bakery, equipment included, transferable lease",
          "Example listing: municipal auction of light commercial service vehicles",
        ],
        contentMarkdown: `## Sample Deal Digest — Ontario Region

This is a sample to show the layout. The listings below are invented and are not for sale.

### 1. Example: Commercial Plumbing Contractor
- **Status**: Owner retirement transition
- **Revenue**: The listed figure would appear here
- **Staff**: Team size and licences would appear here
- **Source**: A link to the original listing would appear here

### 2. Example: Commercial Fleet Surplus
- **Items**: Light commercial service vans
- **Auction Date**: The date from the auction notice would appear here
- **Terms**: Title and inspection details from the notice would appear here`,
        generatedBy: "hybrid",
        status: "draft",
        isSample: true,
      },
    ],
  },
  {
    id: "tender-brief",
    slug: "tender-brief",
    name: "Tender Brief: Ontario Municipal RFPs",
    tagline: "Planned weekly digest of municipal and provincial tenders for small businesses.",
    description:
      "A planned weekly digest of open government tenders and public sector RFPs for independent businesses, contractors, and technology service providers across Ontario. It is not being sent yet. You can read a sample issue and register your interest.",
    topic: "Government Procurement & Public Tenders",
    audience: "Contractors, digital agencies, IT consultancies, and facilities operators",
    categories: ["procurement", "contracts", "government"],
    tags: ["rfp", "tenders", "municipal", "contracts"],
    generationMode: "hybrid",
    cadence: "weekly",
    deliveryChannel: "email",
    subscriptionModel: "free",
    priceDisplay: "Free",
    editorialOwner: "The Skill Corner Market Intelligence",
    sourceInputs: [
      "MERX Ontario tenders",
      "Biddingo public notices",
      "City of Toronto procurement bulletin",
      "Metrolinx vendor notices",
    ],
    status: "draft",
    visibility: "public",
    sampleIssueSnippet:
      "Sample format: a short list of small-business friendly public tenders. The tenders are invented.",
    issues: [
      {
        id: "tb-001",
        newsletterSlug: "tender-brief",
        issueNumber: 1,
        title: "Sample Brief: Digital Transformation & Web Accessibility RFPs",
        slug: "digital-transformation-rfps",
        summary:
          "A made-up issue that shows the planned format: municipal tenders for accessibility, phone systems, and intake forms. None of these tenders are real.",
        keyTakeaways: [
          "Example tender: accessibility (AODA) audit of a town's web portal",
          "Example tender: cloud phone system move and call menu setup for a city",
          "Example tender: online intake forms for a regional housing program",
        ],
        contentMarkdown: `## Sample Ontario Public Sector RFP Shortlist

This is a sample to show the layout. The tenders below are invented and are not open for bids.

### 1. Example Town: AODA Compliance Audit
- **Scope**: WCAG 2.1 AA audit of external web properties and staff training
- **Submission Deadline**: The closing date from the notice would appear here
- **Format**: Electronic bid submission

### 2. Example City: Reception & Intake Phone System
- **Scope**: Configuration of cloud-based telephony and intake scheduling
- **Submission Deadline**: The closing date from the notice would appear here`,
        generatedBy: "hybrid",
        status: "draft",
        isSample: true,
      },
    ],
  },
];

export function getAllNewsletters(): readonly Newsletter[] {
  return CANONICAL_NEWSLETTERS;
}

export function getNewsletterBySlug(slug: string): Newsletter | undefined {
  return CANONICAL_NEWSLETTERS.find((n) => n.slug === slug || n.id === slug);
}

export function getIssueBySlug(
  newsletterSlug: string,
  issueSlug: string,
): { newsletter: Newsletter; issue: Newsletter["issues"][number] } | undefined {
  const newsletter = getNewsletterBySlug(newsletterSlug);
  if (!newsletter) return undefined;
  const issue = newsletter.issues.find((i) => i.slug === issueSlug);
  if (!issue) return undefined;
  return { newsletter, issue };
}
