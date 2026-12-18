import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/monetization";
import { CATEGORIES } from "@/data/categories";
import { getAllComparisonPairs, getAllTools } from "@/lib/stack-utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/calculator/`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/catches/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/changelog/`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/sponsor/`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${base}/category/${c.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const toolRoutes: MetadataRoute.Sitemap = getAllTools().map((t) => ({
    url: `${base}/tool/${t.slug}/`,
    lastModified: new Date(t.lastVerified),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const compareRoutes: MetadataRoute.Sitemap = getAllComparisonPairs().map((p) => ({
    url: `${base}/compare/${p.slug}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...compareRoutes];
}
