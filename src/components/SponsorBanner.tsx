import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { AD_CONFIG, SPONSOR_CONFIG } from "@/config/monetization";

interface SponsorBannerProps {
  contextLabel?: string;
}

export function SponsorBanner({ contextLabel = "Developer Stacks" }: SponsorBannerProps) {
  if (AD_CONFIG.enabled && AD_CONFIG.publisherId) {
    return (
      <div className="my-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-center text-xs text-zinc-400">
        <div
          data-ea-publisher={AD_CONFIG.publisherId}
          data-ea-type="text"
          className="min-h-[64px] flex items-center justify-center"
        >
          Sponsored partner placement ({AD_CONFIG.provider})
        </div>
      </div>
    );
  }

  return (
    <div className="my-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 via-zinc-900/80 to-zinc-900 p-4 sm:px-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              Featured Sponsor Slot
            </span>
            <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300">
              {contextLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-zinc-200">
            Put your cloud tool, API, or SaaS in front of developers actively comparing stacks—starting at{" "}
            <span className="font-semibold text-white">${SPONSOR_CONFIG.monthlyCategoryPriceUsd}/mo</span> self-serve.
          </p>
        </div>
      </div>
      <Link
        href="/sponsor/"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition"
      >
        Claim Slot
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
