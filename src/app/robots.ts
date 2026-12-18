import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/monetization";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = SITE_CONFIG.domain.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
