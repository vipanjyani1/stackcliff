import { CategoryMeta } from "@/types/stack";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "hosting",
    name: "Web & App Hosting",
    shortName: "Hosting",
    description:
      "Frontend, full-stack, and container hosting free tiers—audited for commercial restrictions, cold starts, and bandwidth overage cliffs.",
    seoTitle: "Best Free Web & App Hosting Tiers (2026) — Hidden Catches & Limits",
    seoDescription:
      "Compare Vercel, Cloudflare Pages, Netlify, Render, Railway, Cloudways, and Hostinger free tiers, commercial restrictions, and bandwidth costs at scale.",
    metricName: "Monthly Bandwidth",
    metricUnit: "GB / mo",
    defaultScaleValues: { starter: 20, growth: 250, scale: 1500 },
    sliderMin: 10,
    sliderMax: 2000,
    sliderStep: 10,
  },
  {
    slug: "databases",
    name: "Cloud Databases",
    shortName: "Databases",
    description:
      "Serverless Postgres, SQLite, NoSQL, and Redis free tiers—tracking idle auto-pause rules, storage caps, and compute cliffs.",
    seoTitle: "Best Free Cloud Database Tiers (2026) — Supabase vs Neon vs Turso",
    seoDescription:
      "Verified free cloud database limits, idle-pause catches, credit card rules, and exact paid scaling costs for Supabase, Neon, Turso, MongoDB Atlas, and more.",
    metricName: "Database Storage",
    metricUnit: "GB stored",
    defaultScaleValues: { starter: 0.4, growth: 8, scale: 50 },
    sliderMin: 0.2,
    sliderMax: 100,
    sliderStep: 0.2,
  },
  {
    slug: "auth",
    name: "Authentication & Users",
    shortName: "Auth",
    description:
      "Managed user authentication and B2B SSO providers—revealing exact MAU caps and enterprise feature paywalls.",
    seoTitle: "Best Free Authentication Providers (2026) — Clerk vs Auth0 vs Supabase Auth",
    seoDescription:
      "Compare free MAU limits, SAML/SSO paywalls, and real monthly cost at 10k to 100k users across Clerk, Supabase Auth, Auth0, Firebase Auth, and Better Auth.",
    metricName: "Monthly Active Users",
    metricUnit: "k MAU",
    defaultScaleValues: { starter: 2, growth: 25, scale: 100 },
    sliderMin: 1,
    sliderMax: 200,
    sliderStep: 1,
  },
  {
    slug: "email",
    name: "Transactional & Marketing Email",
    shortName: "Email",
    description:
      "API email delivery and newsletter platforms—comparing daily send caps, branding watermarks, and per-1k volume pricing.",
    seoTitle: "Best Free Email API & Newsletter Tiers (2026) — Resend vs SES vs Brevo",
    seoDescription:
      "Audit free daily and monthly email limits, domain caps, and scaling costs across Resend, Amazon SES, Brevo, Postmark, Mailgun, and Kit.",
    metricName: "Emails Sent",
    metricUnit: "k emails / mo",
    defaultScaleValues: { starter: 2, growth: 50, scale: 250 },
    sliderMin: 1,
    sliderMax: 500,
    sliderStep: 5,
  },
  {
    slug: "storage",
    name: "Object & File Storage",
    shortName: "Storage",
    description:
      "S3-compatible buckets and file upload services—exposing egress bandwidth traps versus zero-egress alternatives.",
    seoTitle: "Best Free Object Storage Tiers (2026) — Cloudflare R2 vs S3 vs Backblaze B2",
    seoDescription:
      "Compare free GB storage, egress bandwidth fees, and credit card requirements across Cloudflare R2, Backblaze B2, AWS S3, Supabase Storage, and UploadThing.",
    metricName: "Storage + Egress",
    metricUnit: "GB / mo",
    defaultScaleValues: { starter: 5, growth: 150, scale: 1000 },
    sliderMin: 5,
    sliderMax: 2000,
    sliderStep: 10,
  },
  {
    slug: "ai-apis",
    name: "AI & LLM APIs",
    shortName: "AI APIs",
    description:
      "LLM inference APIs compared by free-tier rate limits, data-training policies, and blended cost per million tokens.",
    seoTitle: "Best Free & Cheap LLM APIs (2026) — Gemini vs OpenAI vs Claude vs DeepSeek",
    seoDescription:
      "Compare LLM API free tiers, rate limits, data privacy catches, and exact monthly token costs across Gemini, OpenAI, Claude, DeepSeek, Groq, and OpenRouter.",
    metricName: "Blended LLM Volume",
    metricUnit: "M tokens / mo",
    defaultScaleValues: { starter: 2, growth: 40, scale: 250 },
    sliderMin: 1,
    sliderMax: 500,
    sliderStep: 5,
  },
  {
    slug: "automation",
    name: "Automation & No-Code",
    shortName: "Automation",
    description:
      "Workflow automation and site/funnel builders—tracking task/operation cliffs, self-hosting savings, and recurring plan jumps.",
    seoTitle: "Best Free Automation & No-Code Tiers (2026) — Make vs n8n vs Zapier",
    seoDescription:
      "Compare Make, n8n, Zapier, Pipedream, Webflow, and Systeme.io free limits, multi-step catches, and exact costs at 10k–100k operations/mo.",
    metricName: "Workflow Operations",
    metricUnit: "k ops / mo",
    defaultScaleValues: { starter: 1, growth: 20, scale: 100 },
    sliderMin: 1,
    sliderMax: 200,
    sliderStep: 1,
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
);
