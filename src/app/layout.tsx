import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/config/monetization";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} — Cloud Free Tiers, Hidden Catches & Stack Cost Calculator`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Audit real cloud, database, auth, email, storage, AI API, and automation free tiers. Expose hidden catches (idle pauses, commercial walls, egress traps) and calculate your exact bill at scale.",
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Free Tiers, Hidden Catches & Exact Scaling Costs`,
    description:
      "Compare 40+ developer & SaaS free tiers side-by-side, expose hidden billing cliffs, and optimize your monthly cloud stack.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Cloud Free Tiers & Hidden Catches`,
    description:
      "Compare 40+ developer & SaaS free tiers side-by-side and simulate your stack bill from $0 to 100k users.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
