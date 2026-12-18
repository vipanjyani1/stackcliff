import Link from "next/link";
import { AlertTriangle, CheckCircle2, CreditCard, ExternalLink, ShieldAlert, ArrowRight } from "lucide-react";
import { StackTool } from "@/types/stack";
import { CATEGORY_MAP } from "@/data/categories";
import { getOutboundUrl } from "@/config/monetization";
import { formatUsd } from "@/lib/stack-utils";

export function ToolCard({ tool }: { tool: StackTool }) {
  const category = CATEGORY_MAP[tool.category];
  const topCatch = tool.hiddenCatches[0];
  const outbound = getOutboundUrl(tool.affiliateKey, tool.website);

  const scoreColor =
    tool.freeTierScore >= 8.5
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : tool.freeTierScore >= 6.5
      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
      : "bg-rose-500/15 text-rose-300 border-rose-500/30";

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 hover:border-zinc-700 hover:bg-zinc-900/80 transition">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href={`/tool/${tool.slug}/`}
                className="text-lg font-bold text-white hover:text-emerald-400 transition"
              >
                {tool.name}
              </Link>
              <span className="rounded-md bg-zinc-800/90 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                {category?.shortName}
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-400 line-clamp-2">{tool.tagline}</p>
          </div>
          <div
            className={`shrink-0 rounded-xl border px-2.5 py-1 text-center font-mono ${scoreColor}`}
            title="Free Tier Generosity & Safety Score (out of 10)"
          >
            <div className="text-sm font-bold leading-none tabular-nums">
              {tool.freeTierScore.toFixed(1)}
            </div>
            <div className="text-[9px] uppercase opacity-80 mt-0.5">Score</div>
          </div>
        </div>

        {/* Badges */}
        <div className="mt-3.5 flex flex-wrap gap-1.5 text-[11px] font-medium">
          {tool.hasFreeTier ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-emerald-300">
              <CheckCircle2 className="h-3 w-3" /> Free Tier
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 text-rose-300">
              <ShieldAlert className="h-3 w-3" /> No Free Tier
            </span>
          )}

          {tool.commercialUseAllowed ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-0.5 text-zinc-300">
              Commercial OK
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 border border-rose-500/25 px-2.5 py-0.5 text-rose-300">
              Non-Commercial Only
            </span>
          )}

          {!tool.creditCardRequired ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-zinc-800 px-2.5 py-0.5 text-zinc-300">
              No Credit Card
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-amber-300">
              <CreditCard className="h-3 w-3" /> Card Required
            </span>
          )}
        </div>

        {/* Free limits box */}
        <div className="mt-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-3">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
            Free Allowance
          </div>
          <p className="mt-1 text-xs text-zinc-200 leading-relaxed">
            {tool.freeLimitsSummary}
          </p>
        </div>

        {/* Top hidden catch */}
        {topCatch && (
          <div
            className={`mt-3 rounded-xl border p-3 ${
              topCatch.severity === "high"
                ? "border-rose-500/25 bg-rose-500/5"
                : topCatch.severity === "medium"
                ? "border-amber-500/25 bg-amber-500/5"
                : "border-zinc-800 bg-zinc-900/40"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
              <AlertTriangle
                className={`h-3.5 w-3.5 shrink-0 ${
                  topCatch.severity === "high"
                    ? "text-rose-400"
                    : topCatch.severity === "medium"
                    ? "text-amber-400"
                    : "text-zinc-400"
                }`}
              />
              <span
                className={
                  topCatch.severity === "high"
                    ? "text-rose-300"
                    : topCatch.severity === "medium"
                    ? "text-amber-300"
                    : "text-zinc-300"
                }
              >
                Catch: {topCatch.title}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5">
        <div>
          <div className="text-[10px] font-mono uppercase text-zinc-500">Paid Cliff</div>
          <div className="text-sm font-bold text-white tabular-nums">
            {tool.paidStartsAt.monthlyUsd === 0
              ? "$0 forever"
              : `${formatUsd(tool.paidStartsAt.monthlyUsd)}/mo`}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={outbound.href}
            target="_blank"
            rel={outbound.isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer"}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800/70 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 transition"
          >
            Visit
            <ExternalLink className="h-3 w-3" />
          </a>
          <Link
            href={`/tool/${tool.slug}/`}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Full Audit
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
