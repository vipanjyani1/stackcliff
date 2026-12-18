"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Sparkles,
  TrendingDown,
  Zap,
  ExternalLink,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { CategorySlug, StackTool } from "@/types/stack";
import {
  calculateMonthlyCost,
  formatUsd,
  getCheapestAlternative,
} from "@/lib/stack-utils";
import { getOutboundUrl } from "@/config/monetization";

interface StackCalculatorProps {
  tools: StackTool[];
}

interface LayerState {
  enabled: boolean;
  toolSlug: string;
  units: number;
}

type StackState = Record<CategorySlug, LayerState>;

const PRESETS: Array<{
  id: string;
  label: string;
  description: string;
  isCommercial: boolean;
  state: StackState;
}> = [
  {
    id: "typical-trap",
    label: "Popular Next.js Stack (Watch the Cliffs!)",
    description: "Vercel + Supabase + Clerk + Resend + S3 + OpenAI + Zapier at 25k users",
    isCommercial: true,
    state: {
      hosting: { enabled: true, toolSlug: "vercel", units: 250 },
      databases: { enabled: true, toolSlug: "supabase", units: 8 },
      auth: { enabled: true, toolSlug: "clerk", units: 25 },
      email: { enabled: true, toolSlug: "resend", units: 40 },
      storage: { enabled: true, toolSlug: "aws-s3", units: 250 },
      "ai-apis": { enabled: true, toolSlug: "openai-api", units: 40 },
      automation: { enabled: true, toolSlug: "zapier", units: 20 },
    },
  },
  {
    id: "zero-dollar",
    label: "$0 Commercial Indie Stack",
    description: "Cloudflare Pages + Turso + Better Auth + Brevo + R2 + Gemini + n8n",
    isCommercial: true,
    state: {
      hosting: { enabled: true, toolSlug: "cloudflare-pages", units: 150 },
      databases: { enabled: true, toolSlug: "turso", units: 3 },
      auth: { enabled: true, toolSlug: "better-auth", units: 25 },
      email: { enabled: true, toolSlug: "brevo", units: 8 },
      storage: { enabled: true, toolSlug: "cloudflare-r2", units: 10 },
      "ai-apis": { enabled: true, toolSlug: "google-gemini-api", units: 5 },
      automation: { enabled: true, toolSlug: "n8n", units: 20 },
    },
  },
  {
    id: "ai-agent",
    label: "99% AI Automation Engine",
    description: "Cloudflare Pages + Neon + SES + R2 + Gemini + Make/n8n",
    isCommercial: true,
    state: {
      hosting: { enabled: true, toolSlug: "cloudflare-pages", units: 100 },
      databases: { enabled: true, toolSlug: "neon", units: 2 },
      auth: { enabled: false, toolSlug: "better-auth", units: 2 },
      email: { enabled: true, toolSlug: "amazon-ses", units: 50 },
      storage: { enabled: true, toolSlug: "cloudflare-r2", units: 50 },
      "ai-apis": { enabled: true, toolSlug: "google-gemini-api", units: 40 },
      automation: { enabled: true, toolSlug: "make", units: 20 },
    },
  },
  {
    id: "scale-100k",
    label: "100k MAU Stress Test",
    description: "See which providers explode at 100k users and 1 TB traffic",
    isCommercial: true,
    state: {
      hosting: { enabled: true, toolSlug: "vercel", units: 1500 },
      databases: { enabled: true, toolSlug: "planetscale", units: 50 },
      auth: { enabled: true, toolSlug: "clerk", units: 100 },
      email: { enabled: true, toolSlug: "postmark", units: 250 },
      storage: { enabled: true, toolSlug: "aws-s3", units: 1000 },
      "ai-apis": { enabled: true, toolSlug: "anthropic-claude-api", units: 100 },
      automation: { enabled: true, toolSlug: "zapier", units: 50 },
    },
  },
];

export function StackCalculator({ tools }: StackCalculatorProps) {
  const [isCommercial, setIsCommercial] = useState(true);
  const [stack, setStack] = useState<StackState>(PRESETS[0].state);
  const [activePreset, setActivePreset] = useState<string>(PRESETS[0].id);
  const [copied, setCopied] = useState(false);

  const toolMap = useMemo(
    () => Object.fromEntries(tools.map((t) => [t.slug, t])),
    [tools]
  );

  const toolsByCat = useMemo(() => {
    const map: Record<string, StackTool[]> = {};
    for (const cat of CATEGORIES) {
      map[cat.slug] = tools
        .filter((t) => t.category === cat.slug)
        .sort((a, b) => b.freeTierScore - a.freeTierScore);
    }
    return map;
  }, [tools]);

  const analysis = useMemo(() => {
    let totalMonthly = 0;
    let totalPotentialSavings = 0;
    const rows: Array<{
      category: (typeof CATEGORIES)[number];
      layer: LayerState;
      tool: StackTool;
      cost: ReturnType<typeof calculateMonthlyCost>;
      alternative: ReturnType<typeof getCheapestAlternative>;
    }> = [];

    for (const cat of CATEGORIES) {
      const layer = stack[cat.slug];
      const tool = toolMap[layer.toolSlug] ?? toolsByCat[cat.slug][0];
      if (!tool) continue;
      const cost = calculateMonthlyCost(tool, layer.units, isCommercial);
      const alternative = getCheapestAlternative(tool, layer.units, isCommercial);
      if (layer.enabled) {
        totalMonthly += cost.monthlyUsd;
        if (alternative) {
          totalPotentialSavings += alternative.monthlySavings;
        }
      }
      rows.push({ category: cat, layer, tool, cost, alternative });
    }

    const activeCatches = rows
      .filter((r) => r.layer.enabled)
      .flatMap((r) =>
        r.tool.hiddenCatches
          .filter((c) => c.severity === "high" || r.cost.hitCommercialWall)
          .map((c) => ({ toolName: r.tool.name, slug: r.tool.slug, ...c }))
      );

    return {
      rows,
      totalMonthly: Math.round(totalMonthly * 100) / 100,
      totalPotentialSavings: Math.round(totalPotentialSavings * 100) / 100,
      activeCatches,
    };
  }, [stack, toolMap, toolsByCat, isCommercial]);

  const updateLayer = (cat: CategorySlug, patch: Partial<LayerState>) => {
    setActivePreset("custom");
    setStack((prev) => ({
      ...prev,
      [cat]: { ...prev[cat], ...patch },
    }));
  };

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setIsCommercial(preset.isCommercial);
    setStack(preset.state);
    setActivePreset(preset.id);
  };

  const applyAllCheapest = () => {
    setActivePreset("optimized");
    setStack((prev) => {
      const next = { ...prev };
      for (const row of analysis.rows) {
        if (row.layer.enabled && row.alternative) {
          next[row.category.slug] = {
            ...next[row.category.slug],
            toolSlug: row.alternative.tool.slug,
          };
        }
      }
      return next;
    });
  };

  const copySummary = async () => {
    const lines = [
      `## My Cloud Stack Cost Audit (${isCommercial ? "Commercial App" : "Personal Hobby"})`,
      ...analysis.rows
        .filter((r) => r.layer.enabled)
        .map(
          (r) =>
            `- **${r.category.shortName}:** ${r.tool.name} (${r.layer.units} ${r.category.metricUnit}) -> **${formatUsd(
              r.cost.monthlyUsd
            )}/mo** (${r.cost.planUsed})`
        ),
      "",
      `**Total Estimated Monthly Bill:** ${formatUsd(analysis.totalMonthly)}/mo (${formatUsd(
        analysis.totalMonthly * 12
      )}/yr)`,
      analysis.totalPotentialSavings > 0
        ? `**Potential Savings Found:** ${formatUsd(analysis.totalPotentialSavings)}/mo by swapping high-cliff providers.`
        : `**Status:** Optimized near minimum possible cloud cost.`,
      "",
      `Audited with StackCliff: https://stackcliff.com/calculator/`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  return (
    <div className="space-y-6">
      {/* Presets bar */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-400" />
              Quick Stack Presets
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Load a real-world architecture and adjust usage sliders to spot pricing cliffs.
            </p>
          </div>

          {/* Commercial toggle */}
          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setIsCommercial(true)}
              className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                isCommercial
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Commercial / Monetized
            </button>
            <button
              type="button"
              onClick={() => setIsCommercial(false)}
              className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                !isCommercial
                  ? "bg-emerald-500 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Personal Hobby
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`text-left rounded-xl border p-3 transition cursor-pointer ${
                activePreset === p.id
                  ? "border-emerald-500/60 bg-emerald-500/10"
                  : "border-zinc-800 bg-zinc-950/70 hover:border-zinc-700"
              }`}
            >
              <div className="text-xs font-bold text-white">{p.label}</div>
              <div className="mt-1 text-[11px] text-zinc-400 leading-snug">
                {p.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Interactive Layer Controls */}
        <div className="space-y-4 lg:col-span-2">
          {analysis.rows.map(({ category, layer, tool, cost, alternative }) => {
            const outbound = getOutboundUrl(tool.affiliateKey, tool.website);
            return (
              <div
                key={category.slug}
                className={`rounded-2xl border p-4 sm:p-5 transition ${
                  layer.enabled
                    ? "border-zinc-800 bg-zinc-900/60"
                    : "border-zinc-800/50 bg-zinc-950/50 opacity-60"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={layer.enabled}
                      onChange={(e) =>
                        updateLayer(category.slug, { enabled: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-zinc-700 accent-emerald-500 cursor-pointer"
                      aria-label={`Include ${category.name}`}
                    />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                        {category.name}
                      </div>
                      <select
                        value={tool.slug}
                        disabled={!layer.enabled}
                        onChange={(e) =>
                          updateLayer(category.slug, { toolSlug: e.target.value })
                        }
                        className="mt-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-sm font-semibold text-white focus:border-emerald-500 focus:outline-none"
                      >
                        {toolsByCat[category.slug].map((opt) => (
                          <option key={opt.slug} value={opt.slug}>
                            {opt.name} (Score {opt.freeTierScore.toFixed(1)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Cost badge */}
                  <div className="text-right">
                    <div
                      className={`text-xl font-bold font-mono tabular-nums ${
                        !layer.enabled
                          ? "text-zinc-500"
                          : cost.monthlyUsd === 0
                          ? "text-emerald-400"
                          : cost.monthlyUsd >= 100
                          ? "text-rose-400"
                          : "text-white"
                      }`}
                    >
                      {layer.enabled ? `${formatUsd(cost.monthlyUsd)}/mo` : "Excluded"}
                    </div>
                    {layer.enabled && (
                      <div className="text-[11px] text-zinc-400">{cost.reason}</div>
                    )}
                  </div>
                </div>

                {layer.enabled && (
                  <>
                    {/* Slider */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-400">
                          {category.metricName}:{" "}
                          <strong className="font-mono text-white tabular-nums">
                            {layer.units} {category.metricUnit}
                          </strong>
                        </span>
                        <div className="flex items-center gap-1.5 text-[11px]">
                          {(["starter", "growth", "scale"] as const).map((tier) => (
                            <button
                              key={tier}
                              type="button"
                              onClick={() =>
                                updateLayer(category.slug, {
                                  units: category.defaultScaleValues[tier],
                                })
                              }
                              className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 capitalize text-zinc-400 hover:text-white hover:border-zinc-700 cursor-pointer"
                            >
                              {tier}
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        type="range"
                        min={category.sliderMin}
                        max={category.sliderMax}
                        step={category.sliderStep}
                        value={layer.units}
                        onChange={(e) =>
                          updateLayer(category.slug, {
                            units: Number(e.target.value),
                          })
                        }
                        className="mt-2 w-full cursor-pointer"
                      />
                    </div>

                    {/* Commercial wall warning */}
                    {cost.hitCommercialWall && (
                      <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-200">
                        <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                        <span>
                          <strong>Commercial Trap Triggered:</strong> {tool.name} restricts free usage for commercial apps, forcing{" "}
                          <strong>{formatUsd(cost.monthlyUsd)}/mo</strong> immediately.
                        </span>
                      </div>
                    )}

                    {/* Cheapest swap suggestion */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/70 pt-3 text-xs">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/tool/${tool.slug}/`}
                          className="text-zinc-400 hover:text-emerald-400 transition"
                        >
                          Audit {tool.name} →
                        </Link>
                        <a
                          href={outbound.href}
                          target="_blank"
                          rel={outbound.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
                          className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition"
                        >
                          Official site <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>

                      {alternative && (
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(category.slug, {
                              toolSlug: alternative.tool.slug,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition cursor-pointer"
                        >
                          <TrendingDown className="h-3.5 w-3.5" />
                          Swap to {alternative.tool.name} (Save{" "}
                          {formatUsd(alternative.monthlySavings)}/mo)
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Summary & Optimizer */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 shadow-xl shadow-black/30">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Estimated Monthly Stack Bill
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span
                  className={`text-4xl font-extrabold font-mono tabular-nums ${
                    analysis.totalMonthly === 0
                      ? "text-emerald-400"
                      : analysis.totalMonthly >= 250
                      ? "text-rose-400"
                      : "text-white"
                  }`}
                >
                  {formatUsd(analysis.totalMonthly)}
                </span>
                <span className="text-sm text-zinc-400">/ month</span>
              </div>
              <div className="mt-1 text-xs text-zinc-400 font-mono tabular-nums">
                {formatUsd(analysis.totalMonthly * 12)} / year projected
              </div>

              {/* One-click Optimizer */}
              {analysis.totalPotentialSavings > 0 ? (() => {
                const optimizedMonthly = Math.max(
                  0,
                  Math.round((analysis.totalMonthly - analysis.totalPotentialSavings) * 100) / 100
                );
                const displaySavings = Math.max(
                  0,
                  Math.round(analysis.totalMonthly) - Math.round(optimizedMonthly)
                );
                return (
                <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                    <Sparkles className="h-4 w-4" />
                    Save {formatUsd(displaySavings)}/mo (
                    {formatUsd(displaySavings * 12)}/yr)
                  </div>
                  <p className="mt-1 text-xs text-zinc-300">
                    Swapping high-cliff providers in your current stack cuts your bill to{" "}
                    <strong className="text-white">
                      {formatUsd(optimizedMonthly)}/mo
                    </strong>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={applyAllCheapest}
                    className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition cursor-pointer"
                  >
                    Apply Cheapest Alternatives
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                );
              })() : (
                <div className="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-xs text-emerald-300">
                  Your selected stack is already at the lowest cost among audited providers for this usage level.
                </div>
              )}

              {/* Shareable copy button */}
              <button
                type="button"
                onClick={copySummary}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied Markdown Summary!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Stack Audit Summary
                  </>
                )}
              </button>

              {/* High-severity catches in selected stack */}
              {analysis.activeCatches.length > 0 && (
                <div className="mt-5 border-t border-zinc-800 pt-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                    Active Stack Traps ({analysis.activeCatches.length})
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {analysis.activeCatches.slice(0, 5).map((c, idx) => (
                      <li
                        key={`${c.slug}-${idx}`}
                        className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-2.5 text-xs"
                      >
                        <div className="font-semibold text-zinc-200">
                          {c.toolName}: {c.title}
                        </div>
                        <p className="mt-0.5 text-[11px] text-zinc-400 leading-relaxed">
                          {c.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
