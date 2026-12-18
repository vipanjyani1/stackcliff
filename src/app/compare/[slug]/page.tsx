import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Trophy,
  XCircle,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import {
  calculateMonthlyCost,
  formatUsd,
  getAllComparisonPairs,
  getComparisonBySlug,
} from "@/lib/stack-utils";
import { getOutboundUrl } from "@/config/monetization";
import { SponsorBanner } from "@/components/SponsorBanner";

export function generateStaticParams() {
  return getAllComparisonPairs().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) return {};
  const { toolA, toolB } = pair;
  return {
    title: `${toolA.name} vs ${toolB.name} (2026) — Free Tier Limits, Traps & Pricing Cliff`,
    description: `Head-to-head comparison of ${toolA.name} vs ${toolB.name}: free tier limits, commercial restrictions, hidden catches, and exact monthly bills from MVP to 100k scale.`,
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pair = getComparisonBySlug(slug);
  if (!pair) notFound();

  const { toolA, toolB } = pair;
  const cat = CATEGORY_MAP[pair.category];

  const freeWinner =
    toolA.freeTierScore >= toolB.freeTierScore ? toolA : toolB;

  const stages = [
    { label: "Starter MVP", units: cat.defaultScaleValues.starter },
    { label: "Growth Stage", units: cat.defaultScaleValues.growth },
    { label: "High Scale", units: cat.defaultScaleValues.scale },
  ];

  const growthA = calculateMonthlyCost(toolA, cat.defaultScaleValues.growth, true);
  const growthB = calculateMonthlyCost(toolB, cat.defaultScaleValues.growth, true);
  const cheaperAtGrowth =
    growthA.monthlyUsd === growthB.monthlyUsd
      ? null
      : growthA.monthlyUsd < growthB.monthlyUsd
      ? { winner: toolA, savings: Math.round((growthB.monthlyUsd - growthA.monthlyUsd) * 100) / 100 }
      : { winner: toolB, savings: Math.round((growthA.monthlyUsd - growthB.monthlyUsd) * 100) / 100 };

  const outA = getOutboundUrl(toolA.affiliateKey, toolA.website);
  const outB = getOutboundUrl(toolB.affiliateKey, toolB.website);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Which has a better free tier: ${toolA.name} or ${toolB.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${freeWinner.name} scores higher for free-tier generosity (${freeWinner.freeTierScore}/10 vs ${
            (freeWinner.slug === toolA.slug ? toolB : toolA).freeTierScore
          }/10), offering: ${freeWinner.freeLimitsSummary}.`,
        },
      },
      {
        "@type": "Question",
        name: `Which is cheaper at scale: ${toolA.name} or ${toolB.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: cheaperAtGrowth
            ? `At growth volume (${cat.defaultScaleValues.growth} ${cat.metricUnit}), ${cheaperAtGrowth.winner.name} saves approximately $${cheaperAtGrowth.savings}/month compared to its rival.`
            : `${toolA.name} and ${toolB.name} cost roughly the same ($${growthA.monthlyUsd}/mo) at typical growth volume.`,
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav className="text-xs text-zinc-500 flex items-center gap-2">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link href={`/category/${cat.slug}/`} className="hover:text-white">
          {cat.name}
        </Link>
        <span>/</span>
        <span className="text-zinc-300">
          {toolA.name} vs {toolB.name}
        </span>
      </nav>

      <div className="mt-4">
        <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
          Head-to-Head Pricing Audit • {cat.name}
        </div>
        <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {toolA.name} vs {toolB.name} (2026)
        </h1>
        <p className="mt-2.5 text-base text-zinc-400">
          Exact free-tier allowances, commercial restrictions, hidden billing traps, and monthly cost simulations from MVP to scale.
        </p>
      </div>

      {/* Verdict Box */}
      <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
          <Trophy className="h-4 w-4" />
          Quick Verdict
        </div>
        <p className="mt-2 text-sm sm:text-base text-zinc-100 leading-relaxed">
          For free-tier generosity and fewer early traps,{" "}
          <strong className="text-emerald-300">{freeWinner.name}</strong> wins (
          {freeWinner.freeTierScore.toFixed(1)}/10).{" "}
          {cheaperAtGrowth ? (
            <>
              At commercial growth scale ({cat.defaultScaleValues.growth} {cat.metricUnit}),{" "}
              <strong className="text-white">{cheaperAtGrowth.winner.name}</strong> saves{" "}
              <strong className="text-emerald-300 font-mono">
                {formatUsd(cheaperAtGrowth.savings)}/mo ({formatUsd(cheaperAtGrowth.savings * 12)}/yr)
              </strong>
              .
            </>
          ) : (
            <>Both providers cost roughly the same at typical growth volume.</>
          )}
        </p>
      </div>

      {/* Side-by-Side Specs Table */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/50">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/70">
              <th className="px-4 py-3.5 text-xs font-mono uppercase text-zinc-400 w-1/4">
                Attribute
              </th>
              <th className="px-4 py-3.5 font-bold text-white w-[37.5%]">
                <Link href={`/tool/${toolA.slug}/`} className="hover:text-emerald-400">
                  {toolA.name}
                </Link>
              </th>
              <th className="px-4 py-3.5 font-bold text-white w-[37.5%]">
                <Link href={`/tool/${toolB.slug}/`} className="hover:text-emerald-400">
                  {toolB.name}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Free Tier Score</td>
              <td className="px-4 py-3.5 font-mono font-bold text-emerald-400">
                {toolA.freeTierScore.toFixed(1)} / 10
              </td>
              <td className="px-4 py-3.5 font-mono font-bold text-emerald-400">
                {toolB.freeTierScore.toFixed(1)} / 10
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Has Free Tier</td>
              <td className="px-4 py-3.5">
                {toolA.hasFreeTier ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Yes
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-rose-400">
                    <XCircle className="h-4 w-4" /> No
                  </span>
                )}
              </td>
              <td className="px-4 py-3.5">
                {toolB.hasFreeTier ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Yes
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-rose-400">
                    <XCircle className="h-4 w-4" /> No
                  </span>
                )}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Commercial on Free</td>
              <td className="px-4 py-3.5">
                {toolA.commercialUseAllowed ? (
                  <span className="text-emerald-300 font-medium">Allowed</span>
                ) : (
                  <span className="text-rose-400 font-semibold">Prohibited</span>
                )}
              </td>
              <td className="px-4 py-3.5">
                {toolB.commercialUseAllowed ? (
                  <span className="text-emerald-300 font-medium">Allowed</span>
                ) : (
                  <span className="text-rose-400 font-semibold">Prohibited</span>
                )}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Credit Card Required</td>
              <td className="px-4 py-3.5 text-zinc-200">
                {toolA.creditCardRequired ? "Yes" : "No"}
              </td>
              <td className="px-4 py-3.5 text-zinc-200">
                {toolB.creditCardRequired ? "Yes" : "No"}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Free Allowance</td>
              <td className="px-4 py-3.5 text-xs text-zinc-200 leading-relaxed">
                {toolA.freeLimitsSummary}
              </td>
              <td className="px-4 py-3.5 text-xs text-zinc-200 leading-relaxed">
                {toolB.freeLimitsSummary}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3.5 text-zinc-400 font-medium">Paid Plan Starts</td>
              <td className="px-4 py-3.5 font-mono text-white">
                {toolA.paidStartsAt.monthlyUsd === 0
                  ? "$0 forever"
                  : `${formatUsd(toolA.paidStartsAt.monthlyUsd)}/mo (${toolA.paidStartsAt.planName})`}
              </td>
              <td className="px-4 py-3.5 font-mono text-white">
                {toolB.paidStartsAt.monthlyUsd === 0
                  ? "$0 forever"
                  : `${formatUsd(toolB.paidStartsAt.monthlyUsd)}/mo (${toolB.paidStartsAt.planName})`}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Cost by Scale Simulation */}
      <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">
              Commercial Monthly Cost: {toolA.name} vs {toolB.name}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Simulated for a commercial/monetized project across {cat.metricName.toLowerCase()}.
            </p>
          </div>
          <Link
            href="/calculator/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline"
          >
            <Calculator className="h-3.5 w-3.5" />
            Customize sliders →
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-[11px] font-mono uppercase text-zinc-400">
                <th className="py-2.5 pr-4">Stage</th>
                <th className="py-2.5 px-4">{toolA.name}</th>
                <th className="py-2.5 px-4">{toolB.name}</th>
                <th className="py-2.5 pl-4">Cheaper Choice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {stages.map((s) => {
                const cA = calculateMonthlyCost(toolA, s.units, true);
                const cB = calculateMonthlyCost(toolB, s.units, true);
                const diff = Math.abs(cA.monthlyUsd - cB.monthlyUsd);
                const win =
                  cA.monthlyUsd === cB.monthlyUsd
                    ? "Tie"
                    : cA.monthlyUsd < cB.monthlyUsd
                    ? `${toolA.name} (Save ${formatUsd(diff)}/mo)`
                    : `${toolB.name} (Save ${formatUsd(diff)}/mo)`;
                return (
                  <tr key={s.label}>
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-white">{s.label}</div>
                      <div className="text-xs font-mono text-zinc-500">
                        {s.units} {cat.metricUnit}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-white tabular-nums whitespace-nowrap">
                      {formatUsd(cA.monthlyUsd)}/mo
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-white tabular-nums whitespace-nowrap">
                      {formatUsd(cB.monthlyUsd)}/mo
                    </td>
                    <td className="py-3 pl-4 font-semibold text-emerald-400 min-w-[160px]">{win}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <SponsorBanner contextLabel={`${toolA.name} vs ${toolB.name}`} />

      {/* Side-by-Side Hidden Catches */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {[
          { tool: toolA, out: outA },
          { tool: toolB, out: outB },
        ].map(({ tool, out }) => (
          <div
            key={tool.slug}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
          >
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                {tool.name} Hidden Catches
              </h2>
              <div className="mt-3 space-y-2.5">
                {tool.hiddenCatches.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 text-xs"
                  >
                    <div className="font-bold text-zinc-100">{c.title}</div>
                    <p className="mt-1 text-zinc-400 leading-relaxed">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 pt-3 border-t border-zinc-800">
              <a
                href={out.href}
                target="_blank"
                rel={out.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
              >
                Try {tool.name}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                href={`/tool/${tool.slug}/`}
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 transition"
              >
                Full Audit
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
