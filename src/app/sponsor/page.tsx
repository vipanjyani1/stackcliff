import type { Metadata } from "next";
import { CheckCircle2, Sparkles, ArrowUpRight, Send } from "lucide-react";
import { SITE_CONFIG, SPONSOR_CONFIG } from "@/config/monetization";
import { getAllComparisonPairs, getAllTools } from "@/lib/stack-utils";

export const metadata: Metadata = {
  title: `Sponsor or Submit a Tool | ${SITE_CONFIG.name}`,
  description:
    "Reach high-intent developers, indie founders, and CTOs actively comparing cloud, database, auth, email, and AI API stacks. Self-serve monthly sponsorships and expedited tool audits.",
};

export default function SponsorPage() {
  const toolCount = getAllTools().length;
  const compCount = getAllComparisonPairs().length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" />
          Self-Serve B2B Sponsorships
        </div>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Reach Builders at the Exact Moment They Pick Their Stack
        </h1>
        <p className="mt-4 text-base text-zinc-400 leading-relaxed">
          {SITE_CONFIG.name} indexes {toolCount}+ developer tools and {compCount}+ head-to-head comparison pages for founders comparing free tiers and scaling costs. Zero sales calls—book a slot in 60 seconds.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Tier 1: Expedited Listing */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <div className="text-xs font-mono uppercase text-zinc-400">One-Time</div>
            <h2 className="mt-1 text-xl font-bold text-white">Expedited Audit & Listing</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold font-mono text-white">
                ${SPONSOR_CONFIG.expeditedListingPriceUsd}
              </span>
              <span className="text-sm text-zinc-400">one-time</span>
            </div>
            <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
              Get your cloud tool, API, or SaaS audited, added to the Stack Calculator, and paired into head-to-head comparison pages within 48 hours.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Full pricing & free-tier audit page
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Auto-generated vs. competitor pages
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Included in Interactive Cost Calculator
              </li>
            </ul>
          </div>
          <a
            href={SPONSOR_CONFIG.submitToolFormUrl}
            className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition"
          >
            <Send className="h-4 w-4" />
            Submit Tool
          </a>
        </div>

        {/* Tier 2: Category Sponsor */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-b from-emerald-500/10 to-zinc-900/70 p-6 shadow-lg shadow-emerald-500/10">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-emerald-400">Most Popular</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                1 SLOT / CATEGORY
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-white">Category Sponsor</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold font-mono text-white">
                ${SPONSOR_CONFIG.monthlyCategoryPriceUsd}
              </span>
              <span className="text-sm text-zinc-400">/ month</span>
            </div>
            <p className="mt-3 text-xs text-zinc-300 leading-relaxed">
              Own the featured placement banner on your category hub and every head-to-head comparison page in that category.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Pinned banner across 15–25 comparison pages
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Dofollow sponsor link + custom CTA copy
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Cancel anytime with 1 click via Stripe
              </li>
            </ul>
          </div>
          <a
            href={SPONSOR_CONFIG.featuredCategoryCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Book Category Slot
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Tier 3: Sitewide Partner */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div>
            <div className="text-xs font-mono uppercase text-sky-400">Maximum Visibility</div>
            <h2 className="mt-1 text-xl font-bold text-white">Sitewide + Calculator</h2>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold font-mono text-white">
                ${SPONSOR_CONFIG.monthlyHomepagePriceUsd}
              </span>
              <span className="text-sm text-zinc-400">/ month</span>
            </div>
            <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
              Featured across the Homepage, Interactive Stack Cost Calculator, Hidden Catches index, and weekly pricing changelog.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Above-the-fold Homepage & Calculator banner
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Included in weekly pricing-audit posts
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                Priority pricing updates & custom badge
              </li>
            </ul>
          </div>
          <a
            href={SPONSOR_CONFIG.featuredHomepageCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition"
          >
            Book Sitewide Slot
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-zinc-500">
        Editorial integrity note: Sponsorships never alter Free Tier Scores, hidden-catch disclosures, or calculator cost math.
      </p>
    </div>
  );
}
