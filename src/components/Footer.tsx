import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/config/monetization";

const POPULAR_COMPARISONS = [
  { slug: "cloudflare-pages-vs-vercel", label: "Cloudflare Pages vs Vercel" },
  { slug: "neon-vs-supabase", label: "Neon vs Supabase" },
  { slug: "supabase-vs-turso", label: "Supabase vs Turso" },
  { slug: "clerk-vs-supabase-auth", label: "Clerk vs Supabase Auth" },
  { slug: "amazon-ses-vs-resend", label: "Amazon SES vs Resend" },
  { slug: "aws-s3-vs-cloudflare-r2", label: "AWS S3 vs Cloudflare R2" },
  { slug: "make-vs-zapier", label: "Make vs Zapier" },
  { slug: "make-vs-n8n", label: "Make vs n8n" },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="text-lg font-bold text-white">{SITE_CONFIG.name}</div>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              {SITE_CONFIG.tagline} Automatically audited weekly so you never get hit by surprise cloud bills.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              Transparency: Some outbound links may be affiliate links that support free weekly audits at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Categories
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}/`}
                    className="hover:text-emerald-400 transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Top Comparisons
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              {POPULAR_COMPARISONS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/compare/${c.slug}/`}
                    className="hover:text-emerald-400 transition"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Resources
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/calculator/" className="hover:text-emerald-400 transition">
                  Zero-to-Scale Stack Calculator
                </Link>
              </li>
              <li>
                <Link href="/catches/" className="hover:text-emerald-400 transition">
                  All Hidden Catches Database
                </Link>
              </li>
              <li>
                <Link href="/changelog/" className="hover:text-emerald-400 transition">
                  Weekly Pricing Changelog
                </Link>
              </li>
              <li>
                <Link href="/sponsor/" className="hover:text-emerald-400 transition">
                  Sponsor a Category / Submit Tool
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} {SITE_CONFIG.name}. Pricing estimates verified weekly; confirm on official provider pages before enterprise commitments.</div>
          <div className="font-mono">Built for $0-to-scale builders</div>
        </div>
      </div>
    </footer>
  );
}
