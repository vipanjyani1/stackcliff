import type { Metadata } from "next";
import { getAllTools } from "@/lib/stack-utils";
import { StackCalculator } from "@/components/StackCalculator";
import { SponsorBanner } from "@/components/SponsorBanner";
import { SITE_CONFIG } from "@/config/monetization";

export const metadata: Metadata = {
  title: "Zero-to-Scale Cloud Stack Cost Calculator (2026)",
  description:
    "Interactive developer & SaaS cloud cost calculator. Simulate your Hosting, Database, Auth, Email, Storage, AI API, and Automation bills from $0 to 100k users and expose hidden pricing cliffs.",
};

export default function CalculatorPage() {
  const tools = getAllTools();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_CONFIG.name} Zero-to-Scale Stack Cost Calculator`,
    url: `${SITE_CONFIG.domain}/calculator/`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <div className="text-xs font-mono uppercase tracking-wider text-emerald-400">
          Interactive Cost Simulator
        </div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Zero-to-Scale Stack Cost Calculator
        </h1>
        <p className="mt-3 text-base text-zinc-400 leading-relaxed">
          Pick your Hosting, Database, Auth, Email, Storage, AI API, and Automation providers. Toggle{" "}
          <strong className="text-zinc-200">Commercial vs. Personal</strong> and drag usage sliders to see exactly where free tiers break—and how much you save by swapping high-cliff providers.
        </p>
      </div>

      <SponsorBanner contextLabel="Stack Calculator" />

      <div className="mt-6">
        <StackCalculator tools={tools} />
      </div>

      {/* SEO Content Sandwich below the fold */}
      <section className="mt-16 grid grid-cols-1 gap-8 border-t border-zinc-800 pt-10 md:grid-cols-3 text-sm text-zinc-400 leading-relaxed">
        <div>
          <h2 className="text-base font-bold text-white">Why &ldquo;Free&rdquo; Stacks Suddenly Cost $500+/mo</h2>
          <p className="mt-2">
            Most indie developers assemble stacks based on landing-page free tiers without checking commercial clauses or overage multipliers. Combining Vercel Pro seats, Clerk past 10k MAU, AWS S3 egress, and Zapier multi-step workflows can easily turn a $0 MVP into a $600–$2,000/month bill overnight.
          </p>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">The Real $0 Commercial Indie Stack</h2>
          <p className="mt-2">
            Pairing Cloudflare Pages (unlimited free commercial bandwidth), Turso or Neon (generous serverless DB tiers), Better Auth (MIT open-source, $0 at any MAU), Cloudflare R2 ($0 egress), and Amazon SES ($0.10 per 1,000 emails) lets you scale past 50,000 users for under $15/month total.
          </p>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">How Calculations Work</h2>
          <p className="mt-2">
            Every provider formula models official free limits, commercial restrictions, base paid tier entry points, and incremental per-unit overages. Use the one-click <strong>Apply Cheapest Alternatives</strong> optimizer to test swap savings instantly before committing your architecture.
          </p>
        </div>
      </section>
    </div>
  );
}
