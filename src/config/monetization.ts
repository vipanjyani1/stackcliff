/**
 * CENTRALIZED MONETIZATION CONFIG (Your 1% Setup File)
 * ----------------------------------------------------
 * Update these values once to monetize the entire 160+ page site automatically:
 * 1. SITE_CONFIG: Set your custom domain once deployed.
 * 2. AFFILIATE_LINKS: Paste your approved affiliate URLs (high-commission recurring programs marked).
 * 3. SPONSOR_CONFIG: Paste your Stripe / Lemon Squeezy self-serve checkout links.
 * 4. AD_CONFIG: Paste your EthicalAds / Carbon Ads / Google AdSense publisher ID.
 */

export const SITE_CONFIG = {
  name: "StackCliff",
  tagline: "Free tiers, hidden catches, and the exact pricing cliff as you scale.",
  domain: "https://stackcliff.com",
  twitterHandle: "@stackcliff",
  contactEmail: "hello@stackcliff.com",
};

/**
 * Map any tool's `affiliateKey` to your tracking URL.
 * When empty (""), buttons automatically fall back to the tool's clean official website URL.
 */
export const AFFILIATE_LINKS: Record<string, string> = {
  // High-payout recurring & CPA affiliate programs (join these first!)
  webflow: "", // 50% recurring for 12 months
  make: "", // 35% recurring for 12 months
  systeme: "", // 60% lifetime recurring
  kit: "", // 50% Year 1 + recurring
  cloudways: "", // Recurring or high hybrid CPA
  hostinger: "", // ~60% CPA
  railway: "",
  render: "",
  vercel: "",
  supabase: "",
  neon: "",
  turso: "",
  clerk: "",
  resend: "",
  brevo: "",
  postmark: "",
  backblaze: "",
  openrouter: "",
  n8n: "",
};

export const SPONSOR_CONFIG = {
  /** Replace with your Stripe Payment Link or Lemon Squeezy checkout URL */
  featuredCategoryCheckoutUrl: "https://buy.stripe.com/replace-with-your-link",
  featuredHomepageCheckoutUrl: "https://buy.stripe.com/replace-with-your-link",
  submitToolFormUrl: "mailto:hello@stackcliff.com?subject=Submit%20Tool%20to%20StackCliff",
  monthlyCategoryPriceUsd: 99,
  monthlyHomepagePriceUsd: 249,
  expeditedListingPriceUsd: 49,
};

export const AD_CONFIG = {
  /** Set enabled: true once you add your EthicalAds, Carbon Ads, or AdSense ID */
  enabled: false,
  provider: "ethicalads" as "ethicalads" | "carbon" | "adsense",
  publisherId: "",
};

export function getOutboundUrl(affiliateKey: string, fallbackUrl: string): {
  href: string;
  isAffiliate: boolean;
} {
  const custom = AFFILIATE_LINKS[affiliateKey]?.trim();
  if (custom) {
    return { href: custom, isAffiliate: true };
  }
  return { href: fallbackUrl, isAffiliate: false };
}
