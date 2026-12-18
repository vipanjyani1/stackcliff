import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  GitCompare,
  History,
  ShieldCheck,
} from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import {
  getAllComparisonPairs,
  getAllHiddenCatches,
  getAllTools,
  getChangelog,
} from "@/lib/stack-utils";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";
import { SponsorBanner } from "@/components/SponsorBanner";

const FEATURED_VS = [
  "cloudflare-pages-vs-vercel",
  "neon-vs-supabase",
  "supabase-vs-turso",
  "planetscale-vs-supabase",
  "clerk-vs-supabase-auth",
  "better-auth-vs-clerk",
  "amazon-ses-vs-resend",
  "aws-s3-vs-cloudflare-r2",
  "anthropic-claude-api-vs-google-gemini-api",
  "deepseek-api-vs-openai-api",
  "make-vs-zapier",
  "make-vs-n8n",
];

export default function HomePage() {
  const tools = getAllTools();
  const comparisons = getAllComparisonPairs();
  const catches = getAllHiddenCatches();
  const highCatchesCount = catches.filter((c) => c.severity === "high").length;
  const latestChanges = getChangelog().slice(0, 3);

  const featuredComparisonObjs = FEATURED_VS.map((slug) =>
    comparisons.find((c) => c.slug === slug)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-7 sm:p-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Auto-Audited Weekly • {tools.length} Providers • {comparisons.length} Comparisons
        </div>

        <h1 className="mt-5 max-w-3xl text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
          Real Cloud Free Tiers,{" "}
          <span className="text-emerald-400">Hidden Catches</span> & Exact Pricing Cliffs.
        </h1>

        <p className="mt-4 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed">
          Stop finding out about 7-day idle pauses, non-commercial Hobby bans, or $90/TB egress fees{" "}
          <em className="text-zinc-200 not-italic font-medium">after</em> you launch. Audit every provider and simulate your stack cost from $0 to 100k users.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/calculator/"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
          >
            <Calculator className="h-4 w-4" />
            Launch Stack Cost Calculator
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/catches/"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-100 hover:bg-zinc-800 transition"
          >
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            Browse {highCatchesCount} High-Severity Traps
          </Link>
        </div>

        {/* Stat Strip */}
        <div className="mt-9 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-6 sm:grid-cols-4">
          <div>
            <div className="text-2xl font-extrabold font-mono text-white tabular-nums">
              {tools.length}
            </div>
            <div className="text-xs text-zinc-400">Audited Cloud & SaaS Tools</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-mono text-rose-400 tabular-nums">
              {catches.length}
            </div>
            <div className="text-xs text-zinc-400">Hidden Billing Traps Exposed</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-mono text-emerald-400 tabular-nums">
              {comparisons.length}
            </div>
            <div className="text-xs text-zinc-400">Head-to-Head Comparisons</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-mono text-sky-400 tabular-nums">
              7
            </div>
            <div className="text-xs text-zinc-400">Core Stack Categories</div>
          </div>
        </div>
      </section>

      {/* Category Shortcuts */}
      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">Browse by Stack Layer</h2>
          <Link href="/calculator/" className="text-xs font-semibold text-emerald-400 hover:underline">
            Simulate full stack →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((cat) => {
            const catCount = tools.filter((t) => t.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}/`}
                className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5 hover:border-emerald-500/40 hover:bg-zinc-900 transition"
              >
                <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition">
                  {cat.shortName}
                </div>
                <div className="mt-1 text-xs text-zinc-500 font-mono">
                  {catCount} audited
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <SponsorBanner contextLabel="Homepage & Directory" />

      {/* Main Interactive Directory */}
      <div className="mt-8">
        <DirectoryExplorer tools={tools} />
      </div>

      {/* High-intent Head-to-Head Comparisons */}
      <section className="mt-16 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-emerald-400" />
              Most Searched Head-to-Head Comparisons
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Side-by-side free limits, commercial traps, and exact cost at 1k, 10k, and 100k scale.
            </p>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            {comparisons.length} total matchups indexed
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredComparisonObjs.map((pair) => (
            <Link
              key={pair.slug}
              href={`/compare/${pair.slug}/`}
              className="group flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3.5 hover:border-emerald-500/40 transition"
            >
              <div>
                <div className="text-sm font-bold text-zinc-100 group-hover:text-emerald-400 transition">
                  {pair.toolA.name} <span className="text-zinc-500 font-normal">vs</span>{" "}
                  {pair.toolB.name}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500">
                  Score {pair.toolA.freeTierScore.toFixed(1)} vs{" "}
                  {pair.toolB.freeTierScore.toFixed(1)}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-emerald-400 transition" />
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Pricing Changelog */}
      <section className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <History className="h-5 w-5 text-sky-400" />
            Recent Free-Tier & Pricing Audits
          </h2>
          <Link
            href="/changelog/"
            className="text-xs font-semibold text-sky-400 hover:underline"
          >
            View full changelog →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {latestChanges.map((entry) => (
            <Link
              key={entry.id}
              href={`/tool/${entry.toolSlug}/`}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 hover:border-zinc-700 transition"
            >
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>{entry.date}</span>
                <span
                  className={
                    entry.impact === "worse"
                      ? "text-rose-400"
                      : entry.impact === "better"
                      ? "text-emerald-400"
                      : "text-zinc-400"
                  }
                >
                  {entry.impact === "worse"
                    ? "TIGHTER LIMIT"
                    : entry.impact === "better"
                    ? "BETTER VALUE"
                    : "VERIFIED"}
                </span>
              </div>
              <div className="mt-2 text-sm font-bold text-white">{entry.toolName}</div>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                {entry.headline}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          Automated pricing audit script checks official pricing URLs weekly and logs diffs here.
        </div>
      </section>
    </div>
  );
}
