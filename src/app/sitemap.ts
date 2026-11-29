import { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools-registry";
import { BLOG_POSTS } from "@/lib/blog-data";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://freeyoutubetools.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date("2026-11-29T00:00:00Z");
  const toolsUpdated = new Date("2026-11-25T00:00:00Z");
  const legalUpdated = new Date("2026-11-20T00:00:00Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: APP_URL,
      lastModified: siteUpdated,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${APP_URL}/tools`,
      lastModified: toolsUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/blog`,
      lastModified: siteUpdated,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/about`,
      lastModified: legalUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${APP_URL}/contact`,
      lastModified: legalUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${APP_URL}/privacy`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${APP_URL}/terms`,
      lastModified: legalUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${APP_URL}/tools/${tool.slug}`,
    lastModified: toolsUpdated,
    changeFrequency: "weekly" as const,
    priority: tool.popular ? 0.85 : 0.75,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${APP_URL}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...toolRoutes, ...blogRoutes];
}
