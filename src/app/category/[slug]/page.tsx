import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle, GitCompare, Calculator } from "lucide-react";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import {
  calculateMonthlyCost,
  formatUsd,
  getAllComparisonPairs,
  getToolsByCategory,
} from "@/lib/stack-utils";
import { ToolCard } from "@/components/ToolCard";
import { SponsorBanner } from "@/components/SponsorBanner";
import { CategorySlug } from "@/types/stack";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORY_MAP[slug];
  if (!cat) return {};
  return {
    title: cat.seoTitle,
    description: cat.seoDescription,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORY_MAP[slug];
  if (!cat) notFound();

  const tools = getToolsByCategory(cat.slug as CategorySlug);
  const comparisons = getAllComparisonPairs().filter((p) => p.category === cat.slug);
  const topTool = tools[0];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is the best free ${cat.shortName.toLowerCase()} provider in 2026?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${topTool.name} currently holds the highest Free Tier Score (${topTool.freeTierScore}/10) in ${cat.name}, offering: ${topTool.freeLimitsSummary}.`,
        },
      },
      {
        "@type": "Question",
        name: `Which ${cat.shortName.toLowerCase()} tools allow commercial use on their free tier?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: tools
            .filter((t) => t.hasFreeTier && t.commercialUseAllowed)
            .map((t) => t.name)
            .join(", ") || "Check individual provider commercial terms.",
        },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav className="text-xs text-zinc-500 flex items-center gap-2">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <span className="text-zinc-300">{cat.name}</span>
      </nav>

      <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Category Audit • {tools.length} Providers
          </div>
          <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Best Free {cat.name} Tiers (2026)
          </h1>
          <p className="mt-2.5 text-base text-zinc-400 leading-relaxed">
            {cat.description}
          </p>
        </div>
        <Link
          href="/calculator/"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition"
        >
          <Calculator className="h-4 w-4" />
          Simulate {cat.shortName} Cost
        </Link>
      </div>

      <SponsorBanner contextLabel={cat.name} />

      {/* Ranked Comparison Matrix */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/50">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950/70 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              <th className="px-4 py-3.5">Provider</th>
              <th className="px-4 py-3.5">Free Score</th>
              <th className="px-4 py-3.5">Commercial OK</th>
              <th className="px-4 py-3.5">No Card</th>
              <th className="px-4 py-3.5">Paid Starts At</th>
              <th className="px-4 py-3.5">
                Cost @ Growth ({cat.defaultScaleValues.growth} {cat.metricUnit})
              </th>
              <th className="px-4 py-3.5 text-right">Audit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/70">
            {tools.map((tool) => {
              const growthCost = calculateMonthlyCost(
                tool,
                cat.defaultScaleValues.growth,
                true
              );
              return (
                <tr key={tool.slug} className="hover:bg-zinc-900/90 transition">
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/tool/${tool.slug}/`}
                      className="font-bold text-white hover:text-emerald-400"
                    >
                      {tool.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-emerald-400 tabular-nums">
                    {tool.freeTierScore.toFixed(1)}/10
                  </td>
                  <td className="px-4 py-3.5">
                    {tool.commercialUseAllowed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-400" />
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {!tool.creditCardRequired ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <XCircle className="h-4 w-4 text-amber-400" />
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-zinc-200 tabular-nums">
                    {tool.paidStartsAt.monthlyUsd === 0
                      ? "$0"
                      : `${formatUsd(tool.paidStartsAt.monthlyUsd)}/mo`}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-semibold text-white tabular-nums">
                    {formatUsd(growthCost.monthlyUsd)}/mo
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      href={`/tool/${tool.slug}/`}
                      className="text-xs font-semibold text-emerald-400 hover:underline"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detailed Cards */}
      <h2 className="mt-12 text-xl font-bold text-white">
        Detailed {cat.name} Audits
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>

      {/* Head-to-head matchups in this category */}
      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-emerald-400" />
          All {cat.name} Head-to-Head Comparisons ({comparisons.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((pair) => (
            <Link
              key={pair.slug}
              href={`/compare/${pair.slug}/`}
              className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5 text-sm hover:border-emerald-500/40 transition"
            >
              <span className="font-medium text-zinc-200 group-hover:text-emerald-400">
                {pair.toolA.name} vs {pair.toolB.name}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-emerald-400" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
