import type { Metadata } from "next";
import { ToolsGrid } from "@/components/home/tools-grid";
import { TOOLS } from "@/lib/tools-registry";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://freeyoutubetools.com";

export const metadata: Metadata = {
  title: "All 60+ YouTube Creator Tools",
  description:
    "Browse all 60+ free YouTube creator tools: 4K video downloaders, MP3 extractors, AI scriptwriting, tag extractors, earnings calculators, SEO checkers, and channel audits.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "All 60+ YouTube Creator Tools | YT Toolkit Pro",
    description: "The complete collection of 60+ free YouTube tools for creators.",
    url: `${APP_URL}/tools`,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "All 60+ YouTube Creator Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All 60+ YouTube Creator Tools | YT Toolkit Pro",
    description: "The complete collection of 60+ free YouTube tools for creators.",
    images: ["/og-image.png"],
  },
};

export default function ToolsPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All 60+ YouTube Creator Tools",
    description: metadata.description,
    url: `${APP_URL}/tools`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TOOLS.length,
      itemListElement: TOOLS.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: `${APP_URL}/tools/${tool.slug}`,
      })),
    },
  };

  return (
    <div className="min-h-screen pt-4 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <ToolsGrid titleTag="h1" isStandalonePage={true} />
    </div>
  );
}
