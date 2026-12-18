import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, History, TrendingDown, TrendingUp, CheckCircle2 } from "lucide-react";
import { getChangelog } from "@/lib/stack-utils";
import { CATEGORY_MAP } from "@/data/categories";

export const metadata: Metadata = {
  title: "Weekly Cloud & SaaS Pricing Changelog (2026)",
  description:
    "Live public changelog tracking free-tier shutdowns, limit reductions, and pricing improvements across Vercel, Supabase, Neon, Cloudflare, AWS, OpenAI, and more.",
};

export default function ChangelogPage() {
  const entries = getChangelog();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-sky-400">
        <History className="h-3.5 w-3.5" />
        Automated Pricing Radar
      </div>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
        Cloud Free-Tier & Pricing Changelog
      </h1>
      <p className="mt-3 text-base text-zinc-400 leading-relaxed">
        Every week, our automated audit pipeline checks official pricing pages across 40+ developer providers and logs notable free-tier cuts, limit expansions, and hidden policy updates.
      </p>

      <div className="mt-10 relative border-l border-zinc-800 pl-6 space-y-6">
        {entries.map((entry) => {
          const cat = CATEGORY_MAP[entry.category];
          return (
            <article
              key={entry.id}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5"
            >
              <span
                className={`absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-zinc-950 ${
                  entry.impact === "worse"
                    ? "bg-rose-500"
                    : entry.impact === "better"
                    ? "bg-emerald-500"
                    : "bg-sky-500"
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <time className="font-mono text-zinc-400">{entry.date}</time>
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-300">
                    {cat?.shortName ?? entry.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      entry.impact === "worse"
                        ? "bg-rose-500/15 text-rose-300"
                        : entry.impact === "better"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-sky-500/15 text-sky-300"
                    }`}
                  >
                    {entry.impact === "worse" && <TrendingDown className="h-3 w-3" />}
                    {entry.impact === "better" && <TrendingUp className="h-3 w-3" />}
                    {entry.impact === "neutral" && <CheckCircle2 className="h-3 w-3" />}
                    {entry.impact === "worse"
                      ? "TIGHTER / WORSE"
                      : entry.impact === "better"
                      ? "IMPROVED"
                      : "VERIFIED"}
                  </span>
                </div>

                <a
                  href={entry.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition"
                >
                  Official Pricing <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <h2 className="mt-2.5 text-lg font-bold text-white">
                <Link
                  href={`/tool/${entry.toolSlug}/`}
                  className="hover:text-emerald-400 transition"
                >
                  {entry.toolName}
                </Link>
                : {entry.headline}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                {entry.summary}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
