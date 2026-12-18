import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  GitCompare,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { CATEGORY_MAP } from "@/data/categories";
import {
  calculateMonthlyCost,
  formatUsd,
  getAllTools,
  getChangelogForTool,
  getComparisonsForTool,
  getToolBySlug,
} from "@/lib/stack-utils";
import { getOutboundUrl, SITE_CONFIG } from "@/config/monetization";
import { SponsorBanner } from "@/components/SponsorBanner";

export function generateStaticParams() {
  return getAllTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} Free Tier Limits, Hidden Catches & Pricing Cliff (2026)`,
    description: `Verified ${tool.name} free tier audit: ${tool.freeLimitsSummary}. Paid starts at $${tool.paidStartsAt.monthlyUsd}/mo. See hidden traps and exact scaling costs.`,
  };
}

export default async function ToolAuditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const cat = CATEGORY_MAP[tool.category];
  const outbound = getOutboundUrl(tool.affiliateKey, tool.website);
  const comparisons = getComparisonsForTool(tool.slug);
  const changes = getChangelogForTool(tool.slug);

  const scalePoints = [
    { label: "Starter MVP", units: cat.defaultScaleValues.starter },
    { label: "Growth App", units: cat.defaultScaleValues.growth },
    { label: "High Scale", units: cat.defaultScaleValues.scale },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Does ${tool.name} have a free tier in 2026?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: tool.hasFreeTier
            ? `Yes. ${tool.name} offers: ${tool.freeLimitsSummary}. Commercial use is ${
                tool.commercialUseAllowed ? "allowed" : "restricted"
              } and a credit card is ${tool.creditCardRequired ? "required" : "not required"}.`
            : `No. ${tool.name} does not offer a permanent free tier. Paid plans start at $${tool.paidStartsAt.monthlyUsd}/mo (${tool.paidStartsAt.planName}).`,
        },
      },
      {
        "@type": "Question",
        name: `What is the biggest hidden catch with ${tool.name}'s pricing?`,
        acceptedAnswer: {
          "@type": "Answer",
          text:
            tool.hiddenCatches[0]
              ? `${tool.hiddenCatches[0].title}: ${tool.hiddenCatches[0].detail}`
              : `${tool.name} has transparent pricing starting at $${tool.paidStartsAt.monthlyUsd}/mo.`,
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

      {/* Breadcrumb */}
      <nav className="text-xs text-zinc-500 flex items-center gap-2">
        <Link href="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link href={`/category/${cat.slug}/`} className="hover:text-white">
          {cat.name}
        </Link>
        <span>/</span>
        <span className="text-zinc-300">{tool.name}</span>
      </nav>

      {/* Header Card */}
      <div className="mt-4 rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified {tool.lastVerified} • {cat.name}
            </div>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {tool.name} Free Tier & Pricing Audit
            </h1>
            <p className="mt-2 text-base text-zinc-400 max-w-2xl">{tool.tagline}</p>
          </div>

          <div className="shrink-0 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-center font-mono">
            <div className="text-3xl font-extrabold text-emerald-400 tabular-nums">
              {tool.freeTierScore.toFixed(1)}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-emerald-200/80">
              Free Score / 10
            </div>
          </div>
        </div>

        {/* Quick facts grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
            <div className="text-[11px] font-mono uppercase text-zinc-500">Free Tier</div>
            <div className="mt-1 text-sm font-bold text-white">
              {tool.hasFreeTier ? "Yes (Available)" : "No Free Tier"}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
            <div className="text-[11px] font-mono uppercase text-zinc-500">Commercial Use</div>
            <div
              className={`mt-1 text-sm font-bold ${
                tool.commercialUseAllowed ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {tool.commercialUseAllowed ? "Allowed on Free" : "Restricted (Paid Only)"}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
            <div className="text-[11px] font-mono uppercase text-zinc-500">Credit Card</div>
            <div className="mt-1 text-sm font-bold text-white flex items-center gap-1.5">
              {tool.creditCardRequired && <CreditCard className="h-3.5 w-3.5 text-amber-400" />}
              {tool.creditCardRequired ? "Required" : "Not Required"}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5">
            <div className="text-[11px] font-mono uppercase text-zinc-500">Paid Entry</div>
            <div className="mt-1 text-sm font-bold text-white font-mono tabular-nums">
              {tool.paidStartsAt.monthlyUsd === 0
                ? "$0 forever"
                : `${formatUsd(tool.paidStartsAt.monthlyUsd)}/mo`}
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={outbound.href}
            target="_blank"
            rel={outbound.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Try {tool.name}
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={tool.pricingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-800 transition"
          >
            Official Pricing Page
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/calculator/"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-800 transition"
          >
            <Calculator className="h-4 w-4 text-emerald-400" />
            Add to Stack Calculator
          </Link>
        </div>
      </div>

      {/* Hidden Catches Section */}
      <section className="mt-8">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-400" />
          Hidden Catches & Fine Print ({tool.hiddenCatches.length})
        </h2>
        <div className="mt-3 space-y-3">
          {tool.hiddenCatches.map((c, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-4 sm:p-5 ${
                c.severity === "high"
                  ? "border-rose-500/30 bg-rose-500/5"
                  : c.severity === "medium"
                  ? "border-amber-500/25 bg-amber-500/5"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${
                    c.severity === "high"
                      ? "bg-rose-500/20 text-rose-300"
                      : c.severity === "medium"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  {c.severity} severity
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">{c.title}</h3>
              </div>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{c.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free Allowance + Paid Tier */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h2 className="text-base font-bold text-white">Exact Free-Tier Allowance</h2>
          <p className="mt-1.5 text-xs text-zinc-400">{tool.freeLimitsSummary}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-200">
            {tool.freeLimitsDetails.map((d, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h2 className="text-base font-bold text-white">Paid Pricing Cliff</h2>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold font-mono text-white">
              {tool.paidStartsAt.monthlyUsd === 0
                ? "$0"
                : formatUsd(tool.paidStartsAt.monthlyUsd)}
            </span>
            <span className="text-sm text-zinc-400">
              / month ({tool.paidStartsAt.planName})
            </span>
          </div>
          <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
            {tool.paidStartsAt.summary}
          </p>
          <div className="mt-4 border-t border-zinc-800 pt-3">
            <div className="text-xs font-mono uppercase text-zinc-500">Best For</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tool.bestFor.map((b, i) => (
                <span
                  key={i}
                  className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scaling Cost Table */}
      <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 sm:p-6">
        <h2 className="text-lg font-bold text-white">
          Simulated {tool.name} Monthly Bill by Scale
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          Comparing Personal Hobby vs. Commercial Monetized projects across {cat.metricName.toLowerCase()}.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-[11px] font-mono uppercase text-zinc-400">
                <th className="py-2.5 pr-4">Stage</th>
                <th className="py-2.5 px-4">Usage ({cat.metricUnit})</th>
                <th className="py-2.5 px-4">Personal Hobby</th>
                <th className="py-2.5 pl-4">Commercial App</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {scalePoints.map((pt) => {
                const hobby = calculateMonthlyCost(tool, pt.units, false);
                const commercial = calculateMonthlyCost(tool, pt.units, true);
                return (
                  <tr key={pt.label}>
                    <td className="py-3 pr-4 font-semibold text-white">{pt.label}</td>
                    <td className="py-3 px-4 font-mono text-zinc-300 tabular-nums">
                      {pt.units} {cat.metricUnit}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-400 tabular-nums">
                      {formatUsd(hobby.monthlyUsd)}/mo
                    </td>
                    <td className="py-3 pl-4 font-mono font-bold text-white tabular-nums">
                      {formatUsd(commercial.monthlyUsd)}/mo
                      <span className="ml-2 text-xs font-normal font-sans text-zinc-400">
                        ({commercial.planUsed})
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <SponsorBanner contextLabel={`${tool.name} Alternatives`} />

      {/* Pros & Cons */}
      <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
          <h2 className="text-base font-bold text-emerald-400 flex items-center gap-2">
            <ThumbsUp className="h-4 w-4" /> Pros
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {tool.pros.map((p, i) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
          <h2 className="text-base font-bold text-rose-400 flex items-center gap-2">
            <ThumbsDown className="h-4 w-4" /> Cons
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            {tool.cons.map((c, i) => (
              <li key={i}>• {c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Changelog entries if any */}
      {changes.length > 0 && (
        <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
          <h2 className="text-base font-bold text-white">
            Logged Pricing History for {tool.name}
          </h2>
          <div className="mt-3 space-y-3">
            {changes.map((ch) => (
              <div key={ch.id} className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-3.5">
                <div className="text-xs font-mono text-zinc-500">{ch.date}</div>
                <div className="mt-1 text-sm font-semibold text-white">{ch.headline}</div>
                <p className="mt-1 text-xs text-zinc-400">{ch.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Compare against category rivals */}
      <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-emerald-400" />
          Compare {tool.name} vs {cat.shortName} Alternatives
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {comparisons.map((pair) => {
            const rival = pair.toolA.slug === tool.slug ? pair.toolB : pair.toolA;
            return (
              <Link
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm hover:border-emerald-500/40 transition"
              >
                <span className="font-semibold text-zinc-200 group-hover:text-emerald-400">
                  {tool.name} vs {rival.name}
                </span>
                <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-emerald-400" />
              </Link>
            );
          })}
        </div>
      </section>

      <p className="mt-6 text-xs text-zinc-500">
        Audited by {SITE_CONFIG.name}. Always double-check enterprise SLAs on {tool.name}&apos;s official pricing page.
      </p>
    </div>
  );
}
