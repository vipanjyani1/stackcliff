export type CategorySlug =
  | "hosting"
  | "databases"
  | "auth"
  | "email"
  | "storage"
  | "ai-apis"
  | "automation";

export type CatchSeverity = "high" | "medium" | "low";

export interface HiddenCatch {
  severity: CatchSeverity;
  title: string;
  detail: string;
}

export interface PricingTierFormula {
  /** Base monthly price once free tier is exceeded or paid plan is required */
  basePaidMonthlyUsd: number;
  /** Primary scaling unit name for display */
  unitLabel: string;
  /** Units included in the free tier (0 if no free tier) */
  freeIncludedUnits: number;
  /** Units included in the base paid plan */
  paidIncludedUnits: number;
  /** Incremental USD cost per unit above paidIncludedUnits */
  overageUsdPerUnit: number;
  /** Whether commercial projects are forced onto paid plan even below freeIncludedUnits */
  forcesPaidForCommercial?: boolean;
}

export interface StackTool {
  slug: string;
  name: string;
  tagline: string;
  category: CategorySlug;
  website: string;
  pricingUrl: string;
  /** Key used in src/config/monetization.ts for affiliate override */
  affiliateKey: string;
  hasFreeTier: boolean;
  /** 0-10 score measuring generosity & lack of traps */
  freeTierScore: number;
  creditCardRequired: boolean;
  commercialUseAllowed: boolean;
  freeLimitsSummary: string;
  freeLimitsDetails: string[];
  hiddenCatches: HiddenCatch[];
  paidStartsAt: {
    monthlyUsd: number;
    planName: string;
    summary: string;
  };
  /** Formula used by the interactive Zero-to-Scale calculator */
  formula: PricingTierFormula;
  bestFor: string[];
  pros: string[];
  cons: string[];
  lastVerified: string;
  /** Keywords checked by scripts/audit-pricing.mjs against live pricing pages */
  auditAnchors: string[];
  /** Optional commission note shown internally or on sponsor reference */
  featured?: boolean;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  metricName: string;
  metricUnit: string;
  defaultScaleValues: {
    starter: number;
    growth: number;
    scale: number;
  };
  sliderMin: number;
  sliderMax: number;
  sliderStep: number;
}

export interface PricingChangeEntry {
  id: string;
  date: string;
  toolSlug: string;
  toolName: string;
  category: CategorySlug;
  impact: "worse" | "better" | "neutral";
  headline: string;
  summary: string;
  sourceUrl: string;
  detectedBy: "manual-seed" | "automated-audit";
}
