import toolsData from "@/data/tools.json";
import changelogData from "@/data/changelog.json";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { CategorySlug, PricingChangeEntry, StackTool } from "@/types/stack";

const ALL_TOOLS: StackTool[] = toolsData as StackTool[];
const ALL_CHANGELOG: PricingChangeEntry[] = changelogData as PricingChangeEntry[];

export function getAllTools(): StackTool[] {
  return ALL_TOOLS;
}

export function getToolBySlug(slug: string): StackTool | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: CategorySlug): StackTool[] {
  return ALL_TOOLS.filter((t) => t.category === category).sort(
    (a, b) => b.freeTierScore - a.freeTierScore
  );
}

export function getChangelog(): PricingChangeEntry[] {
  return [...ALL_CHANGELOG].sort((a, b) => b.date.localeCompare(a.date));
}

export function getChangelogForTool(slug: string): PricingChangeEntry[] {
  return getChangelog().filter((c) => c.toolSlug === slug);
}

export interface CostResult {
  monthlyUsd: number;
  planUsed: "Free" | "Paid";
  reason: string;
  hitCommercialWall: boolean;
  hitUsageCliff: boolean;
}

/**
 * Deterministic cost estimator used by the Zero-to-Scale calculator
 * and programmatic comparison pages.
 */
export function calculateMonthlyCost(
  tool: StackTool,
  units: number,
  isCommercial: boolean
): CostResult {
  const { formula, hasFreeTier, commercialUseAllowed } = tool;

  const commercialBlocked =
    isCommercial && (!commercialUseAllowed || Boolean(formula.forcesPaidForCommercial));

  const withinFree = hasFreeTier && units <= formula.freeIncludedUnits;

  if (withinFree && !commercialBlocked) {
    return {
      monthlyUsd: 0,
      planUsed: "Free",
      reason: `Within free quota (${formula.freeIncludedUnits} ${formula.unitLabel})`,
      hitCommercialWall: false,
      hitUsageCliff: false,
    };
  }

  const extraUnits = Math.max(0, units - formula.paidIncludedUnits);
  const rawCost = formula.basePaidMonthlyUsd + extraUnits * formula.overageUsdPerUnit;
  const monthlyUsd = Math.round(rawCost * 100) / 100;

  let reason = `${tool.paidStartsAt.planName} ($${formula.basePaidMonthlyUsd}/mo)`;
  if (!hasFreeTier) {
    reason = `No free tier — starts on ${tool.paidStartsAt.planName}`;
  } else if (commercialBlocked && withinFree) {
    reason = `Commercial use forces ${tool.paidStartsAt.planName}`;
  } else if (extraUnits > 0) {
    reason = `${tool.paidStartsAt.planName} + overage (${extraUnits.toFixed(1)} ${formula.unitLabel})`;
  } else {
    reason = `Exceeds free quota (${formula.freeIncludedUnits} ${formula.unitLabel})`;
  }

  return {
    monthlyUsd,
    planUsed: monthlyUsd === 0 ? "Free" : "Paid",
    reason,
    hitCommercialWall: commercialBlocked && withinFree,
    hitUsageCliff: !withinFree && hasFreeTier,
  };
}

export interface ComparisonPair {
  slug: string;
  toolA: StackTool;
  toolB: StackTool;
  category: CategorySlug;
}

/**
 * Generates all deterministic head-to-head comparison pairs within every category.
 * Alphabetical slug ordering avoids duplicate URLs.
 */
export function getAllComparisonPairs(): ComparisonPair[] {
  const pairs: ComparisonPair[] = [];
  for (const cat of CATEGORIES) {
    const catTools = getToolsByCategory(cat.slug).sort((a, b) =>
      a.slug.localeCompare(b.slug)
    );
    for (let i = 0; i < catTools.length; i++) {
      for (let j = i + 1; j < catTools.length; j++) {
        const toolA = catTools[i];
        const toolB = catTools[j];
        pairs.push({
          slug: `${toolA.slug}-vs-${toolB.slug}`,
          toolA,
          toolB,
          category: cat.slug,
        });
      }
    }
  }
  return pairs;
}

export function getComparisonBySlug(slug: string): ComparisonPair | undefined {
  return getAllComparisonPairs().find((p) => p.slug === slug);
}

export function getComparisonsForTool(toolSlug: string): ComparisonPair[] {
  return getAllComparisonPairs().filter(
    (p) => p.toolA.slug === toolSlug || p.toolB.slug === toolSlug
  );
}

export function getCheapestAlternative(
  currentTool: StackTool,
  units: number,
  isCommercial: boolean
): { tool: StackTool; cost: CostResult; monthlySavings: number } | null {
  const currentCost = calculateMonthlyCost(currentTool, units, isCommercial).monthlyUsd;
  const peers = getToolsByCategory(currentTool.category).filter(
    (t) => t.slug !== currentTool.slug
  );

  let best: { tool: StackTool; cost: CostResult; monthlySavings: number } | null = null;
  for (const peer of peers) {
    const peerCost = calculateMonthlyCost(peer, units, isCommercial);
    const savings = Math.round((currentCost - peerCost.monthlyUsd) * 100) / 100;
    if (savings > 0 && (!best || savings > best.monthlySavings)) {
      best = { tool: peer, cost: peerCost, monthlySavings: savings };
    }
  }
  return best;
}

export function getAllHiddenCatches() {
  const severityRank = { high: 0, medium: 1, low: 2 };
  const items: Array<{
    tool: StackTool;
    categoryName: string;
    severity: "high" | "medium" | "low";
    title: string;
    detail: string;
  }> = [];

  for (const tool of ALL_TOOLS) {
    const cat = CATEGORY_MAP[tool.category];
    for (const c of tool.hiddenCatches) {
      items.push({
        tool,
        categoryName: cat?.shortName ?? tool.category,
        severity: c.severity,
        title: c.title,
        detail: c.detail,
      });
    }
  }

  return items.sort(
    (a, b) => severityRank[a.severity] - severityRank[b.severity]
  );
}

export function formatUsd(amount: number): string {
  if (amount === 0) return "$0";
  if (amount < 10) return `$${amount.toFixed(2).replace(/\.00$/, "")}`;
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}
