# StackCliff — Automated Cloud Free-Tier Index & Stack Cost Calculator

StackCliff is a static, zero-server-cost programmatic SEO directory and interactive **Zero-to-Scale Stack Cost Calculator** covering 42 cloud, database, auth, email, storage, AI API, and automation providers across **160+ auto-generated indexable pages**.

## Why This Runs 99% on Autopilot
- **$0/month Hosting:** Static export (`out/`) deploys free on Cloudflare Pages or Vercel with unlimited static bandwidth.
- **160+ Programmatic SEO Pages:** Automatically generates every category hub, individual tool audit, and 107 head-to-head `Tool A vs Tool B` comparison pages + `sitemap.xml` + JSON-LD FAQ schemas from a single `src/data/tools.json` file.
- **Weekly Automated Audits:** `.github/workflows/weekly-audit.yml` runs `npm run audit:pricing` every Monday, checks official pricing URLs for changes, optionally summarizes diffs via Gemini Flash, rebuilds the static site, and opens a ready-to-merge PR.
- **Zero Customer Support:** Free public utility monetized passively via recurring SaaS affiliates, dev-friendly ad slots, and self-serve Stripe sponsorships.

## Your 1% Launch Checklist
1. **Deploy for $0:** Push this folder to a GitHub repo and connect it to **Cloudflare Pages** (Build command: `npm run build`, Output directory: `out`) or **Vercel**.
2. **Plug In Monetization (1 file):** Open `src/config/monetization.ts` and paste:
   - Your custom domain (`SITE_CONFIG.domain`)
   - Your affiliate links (priority high-commission recurring programs: Webflow 50%, Make 35%, Systeme.io 60%, Kit 50%, Cloudways, Hostinger)
   - Your Stripe Payment Link for self-serve `$99/mo` Category Sponsors & `$249/mo` Sitewide Sponsors
   - Your EthicalAds / Carbon Ads / Google AdSense publisher ID once traffic grows
3. **Enable Weekly AI Audits (optional):** Add `GEMINI_API_KEY` (free tier works!) in your GitHub repository **Settings → Secrets → Actions**.
4. **Submit Sitemap:** Add `https://yourdomain.com/sitemap.xml` in Google Search Console.

## Commands
- `npm run dev` — Run local development server
- `npm run validate:data` — Verify all 42 tools, categories, and changelog integrity
- `npm run build` — Build complete static export into `out/` (160+ HTML pages + sitemap)
- `npm run audit:pricing` — Run the automated live pricing checker
