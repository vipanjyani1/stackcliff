import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { getAllHiddenCatches } from "@/lib/stack-utils";
import { SponsorBanner } from "@/components/SponsorBanner";

export const metadata: Metadata = {
  title: "Every Cloud Free-Tier Hidden Catch & Billing Trap (2026)",
  description:
    "Complete database of cloud, database, auth, email, storage, and AI API free-tier traps: 7-day idle pauses, non-commercial Hobby clauses, egress fees, and sudden pricing cliffs.",
};

export default function CatchesPage() {
  const catches = getAllHiddenCatches();
  const highCount = catches.filter((c) => c.severity === "high").length;
  const medCount = catches.filter((c) => c.severity === "medium").length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
        Fine-Print Audit Database
      </div>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
        {catches.length} Cloud Free-Tier Catches Exposed
      </h1>
      <p className="mt-3 text-base text-zinc-400 leading-relaxed max-w-3xl">
        Marketing pages highlight generous headline numbers. Here is every commercial restriction, idle auto-pause rule, expiring 12-month trap, and runaway overage cliff—sorted by severity.
      </p>

      <div className="mt-5 flex flex-wrap gap-3 text-xs font-mono">
        <span className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-rose-300">
          {highCount} HIGH-SEVERITY TRAPS
        </span>
        <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-amber-300">
          {medCount} MEDIUM CATCHES
        </span>
      </div>

      <SponsorBanner contextLabel="Hidden Catches Index" />

      <div className="mt-6 space-y-3">
        {catches.map((item, i) => (
          <div
            key={`${item.tool.slug}-${i}`}
            className={`rounded-2xl border p-5 ${
              item.severity === "high"
                ? "border-rose-500/25 bg-rose-500/5"
                : item.severity === "medium"
                ? "border-amber-500/20 bg-amber-500/5"
                : "border-zinc-800 bg-zinc-900/50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-mono font-bold uppercase ${
                    item.severity === "high"
                      ? "bg-rose-500/20 text-rose-300"
                      : item.severity === "medium"
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  <AlertTriangle className="h-3 w-3" />
                  {item.severity}
                </span>
                <Link
                  href={`/tool/${item.tool.slug}/`}
                  className="text-sm font-bold text-white hover:text-emerald-400 transition"
                >
                  {item.tool.name}
                </Link>
                <span className="text-xs text-zinc-500">• {item.categoryName}</span>
              </div>

              <Link
                href={`/tool/${item.tool.slug}/`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-emerald-400 transition"
              >
                See alternatives <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <h2 className="mt-2.5 text-base font-bold text-zinc-100">{item.title}</h2>
            <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
