import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { NewslettersHubView } from "@/features/newsletters/components/NewslettersHubView";
import { getAllNewsletters } from "@/features/newsletters/data/newsletters";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Executive Briefings & Market Intelligence | The Skill Corner",
  description:
    "Three planned briefings on applied AI, Ontario deals, and municipal tenders. Read sample issues and register your interest.",
  alternates: { canonical: "/newsletters" },
  openGraph: {
    title: "Executive Briefings & Market Intelligence | The Skill Corner",
    description:
      "Planned briefings on applied AI, Ontario deals, and public tenders. Read sample issues and register your interest.",
    url: "https://www.theskillcorner.com/newsletters",
  },
};

export default function NewslettersHubPage() {
  const newsletters = getAllNewsletters();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Executive Briefings", path: "/newsletters" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} />
      <NewslettersHubView newsletters={newsletters} />
    </>
  );
}
