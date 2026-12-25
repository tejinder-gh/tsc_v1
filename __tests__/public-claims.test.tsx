/**
 * What: Guards public pages against subscriber counts and "we already publish this" wording.
 * Why: The homepage once showed "Verified Readership: 295+ Operators". The number was the sum
 *      of three typed-in values, and no newsletter had ever been sent.
 * How: 1. No file that builds a public page may read the subscriberCount field.
 *      2. Rendered public newsletter views must not show a count, even when the data has one.
 *      3. The built-in data must hold no counts, dates, or unlabelled issues.
 *      When briefings really start, change these together with the pages, from measured data.
 */

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import NewsletterDetailPage from "@/app/(marketing)/newsletters/[slug]/page";
import HomePage from "@/app/(marketing)/page";
import { GET as getLlms } from "@/app/llms.txt/route";
import { GET as getLlmsFull } from "@/app/llms-full.txt/route";
import { GET as getPricing } from "@/app/pricing.md/route";
import { getAllOfferings } from "@/features/catalog/data/registry";
import { SINGLE_BRIEFINGS } from "@/features/catalog/domain/bundles";
import { NewslettersHubView } from "@/features/newsletters/components/NewslettersHubView";
import {
  CANONICAL_NEWSLETTERS,
  getNewsletterBySlug,
} from "@/features/newsletters/data/newsletters";
import { interestMessage, registerInterest } from "@/features/newsletters/domain/register-interest";
import { JourneyProvider } from "@/lib/journey";

// The homepage and detail pages have a prompt that needs the app router.
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ push: () => {} }),
}));

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const COUNT_FIELD = /subscriber_?count|total_?subscribers/i;
const COUNT_TEXT = /\d[\d,]*\+?\s*(<[^>]*>\s*)*(subscribers?|readers?|operators)\b|readership/i;
const LIVE_CLAIM =
  /100% signal|verified by senior engineer|registries scanned|active radars|you are subscribed|subscription confirmed|14\+? (monitored|public|official) /i;

/** Operator-only files that may handle a measured count. */
const OPERATOR_ONLY = [
  "app/dashboard/",
  "features/newsletters/domain/types.ts",
  "features/newsletters/components/NewsletterDeliveryPreview.tsx",
];

function sourceFiles(dir: string): string[] {
  return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)
      ? [relative(".", path)]
      : [];
  });
}

function renderPage(page: ReactNode) {
  return renderToStaticMarkup(<JourneyProvider>{page}</JourneyProvider>);
}

async function renderDetail(slug: string) {
  return renderPage(await NewsletterDetailPage({ params: Promise.resolve({ slug }) }));
}

describe("public claims about the planned briefings", () => {
  it("no public source file reads a subscriber count", () => {
    const files = ["app", "components", "content", "features", "lib"]
      .flatMap(sourceFiles)
      .filter((file) => !OPERATOR_ONLY.some((allowed) => file.startsWith(allowed)));

    expect(files.length).toBeGreaterThan(100);
    expect(files).toContain("components/home/BriefingsSection.tsx");
    expect(files.filter((f) => COUNT_FIELD.test(readFileSync(join(ROOT, f), "utf8")))).toEqual([]);
  });

  it("does not render a count even when the data carries one", async () => {
    const counted = CANONICAL_NEWSLETTERS.map((n) => ({ ...n, subscriberCount: 987654 }));
    const html = renderToStaticMarkup(<NewslettersHubView newsletters={counted} />);

    expect(html).not.toMatch(/987,?654|2,?962,?962/);
    expect(html).not.toMatch(COUNT_TEXT);
  });

  it("the homepage, hub, and detail pages make no audience or live-publishing claim", async () => {
    const pages = [
      renderPage(<HomePage />),
      renderPage(<NewslettersHubView newsletters={CANONICAL_NEWSLETTERS} />),
      ...(await Promise.all(CANONICAL_NEWSLETTERS.map((n) => renderDetail(n.slug)))),
    ];

    for (const html of pages) {
      expect(html).not.toMatch(COUNT_TEXT);
      expect(html).not.toMatch(LIVE_CLAIM);
      expect(html).toMatch(/sample/i);
      expect(html).toMatch(/not being sent/i);
    }
  });

  it("machine-readable pages and catalogue data carry no count", async () => {
    for (const get of [getLlms, getLlmsFull, getPricing]) {
      const text = await get().text();
      expect(text).not.toMatch(COUNT_FIELD);
      expect(text).not.toMatch(COUNT_TEXT);
    }
    expect(JSON.stringify(getAllOfferings())).not.toMatch(COUNT_FIELD);
  });

  it("the data holds no counts or dates, and every issue is marked as a sample", () => {
    for (const newsletter of CANONICAL_NEWSLETTERS) {
      expect(newsletter.subscriberCount).toBeUndefined();
      expect(newsletter.lastPublishedAt).toBeUndefined();
      expect(newsletter.nextScheduledAt).toBeUndefined();
      for (const issue of newsletter.issues) {
        expect(issue.isSample).toBe(true);
        expect(issue.publishedAt).toBeUndefined();
        expect(issue.deliveredAt).toBeUndefined();
      }
    }
  });

  it("offers a sample page only for briefings that have one", () => {
    for (const briefing of SINGLE_BRIEFINGS) {
      expect(Boolean(briefing.planned)).toBe(Boolean(getNewsletterBySlug(briefing.slug)));
    }
  });
});

describe("registerInterest", () => {
  afterEach(() => vi.unstubAllGlobals());

  const nameOf = (slug: string) => slug.toUpperCase();
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });

  it("names only the briefings that were accepted", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(reply(200, { delivered: true }))
        .mockResolvedValueOnce(reply(502, { error: "refused" }))
        .mockRejectedValueOnce(new Error("offline")),
    );

    const result = await registerInterest({
      email: "a@example.com",
      slugs: ["one", "two", "three"],
      sourceContext: "test",
    });

    expect(result).toEqual({
      registered: ["one"],
      failed: ["two", "three"],
      recorded: true,
      error: "refused",
    });
    const { title, body } = interestMessage(result, nameOf);
    expect(title).toBe("Your interest is registered.");
    expect(body).toContain("We have your email for ONE.");
    expect(body).toContain("could not register TWO, THREE");
    expect(`${title} ${body}`).not.toMatch(/subscribed|inbox|confirmed/i);
  });

  it("says nothing was recorded when the site has no webhook", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(reply(200, { delivered: false })));

    const result = await registerInterest({
      email: "a@example.com",
      slugs: ["one"],
      sourceContext: "test",
    });

    expect(result.recorded).toBe(false);
    expect(interestMessage(result, nameOf).title).toContain("nothing was recorded");
  });
});
