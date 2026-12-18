import Link from "next/link";
import { Calculator, AlertTriangle, History, Sparkles, Layers } from "lucide-react";
import { SITE_CONFIG } from "@/config/monetization";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/25 transition">
            <Layers className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white leading-none">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
              Free Tier Index
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-zinc-300">
          <Link
            href="/#directory"
            className="rounded-md px-3 py-2 hover:bg-zinc-900 hover:text-white transition"
          >
            Directory
          </Link>
          <Link
            href="/calculator/"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 hover:bg-zinc-900 hover:text-white transition"
          >
            <Calculator className="h-4 w-4 text-emerald-400" />
            Stack Calculator
          </Link>
          <Link
            href="/catches/"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 hover:bg-zinc-900 hover:text-white transition"
          >
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            Hidden Catches
          </Link>
          <Link
            href="/changelog/"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 hover:bg-zinc-900 hover:text-white transition"
          >
            <History className="h-4 w-4 text-sky-400" />
            Changelog
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/calculator/"
            className="md:hidden inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100"
          >
            <Calculator className="h-3.5 w-3.5 text-emerald-400" />
            Calc
          </Link>
          <Link
            href="/sponsor/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition shadow-sm shadow-emerald-500/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Sponsor / Submit
          </Link>
        </div>
      </div>
    </header>
  );
}
