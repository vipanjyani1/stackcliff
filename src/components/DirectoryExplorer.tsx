"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { CategorySlug, StackTool } from "@/types/stack";
import { CATEGORIES } from "@/data/categories";
import { ToolCard } from "./ToolCard";

interface DirectoryExplorerProps {
  tools: StackTool[];
}

type SortOption = "score" | "paid-low" | "catches";

export function DirectoryExplorer({ tools }: DirectoryExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">("all");
  const [onlyFreeTier, setOnlyFreeTier] = useState(false);
  const [onlyCommercial, setOnlyCommercial] = useState(false);
  const [onlyNoCard, setOnlyNoCard] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("score");

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools
      .filter((t) => {
        if (selectedCategory !== "all" && t.category !== selectedCategory) return false;
        if (onlyFreeTier && !t.hasFreeTier) return false;
        if (onlyCommercial && !t.commercialUseAllowed) return false;
        if (onlyNoCard && t.creditCardRequired) return false;
        if (!q) return true;
        return (
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.freeLimitsSummary.toLowerCase().includes(q) ||
          t.hiddenCatches.some(
            (c) => c.title.toLowerCase().includes(q) || c.detail.toLowerCase().includes(q)
          )
        );
      })
      .sort((a, b) => {
        if (sortBy === "score") return b.freeTierScore - a.freeTierScore;
        if (sortBy === "paid-low") return a.paidStartsAt.monthlyUsd - b.paidStartsAt.monthlyUsd;
        return (
          b.hiddenCatches.filter((c) => c.severity === "high").length -
          a.hiddenCatches.filter((c) => c.severity === "high").length
        );
      });
  }, [tools, query, selectedCategory, onlyFreeTier, onlyCommercial, onlyNoCard, sortBy]);

  const hasActiveFilters =
    query !== "" ||
    selectedCategory !== "all" ||
    onlyFreeTier ||
    onlyCommercial ||
    onlyNoCard;

  const resetAll = () => {
    setQuery("");
    setSelectedCategory("all");
    setOnlyFreeTier(false);
    setOnlyCommercial(false);
    setOnlyNoCard(false);
    setSortBy("score");
  };

  return (
    <section id="directory" className="scroll-mt-20">
      {/* Controls */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, limits, or traps (e.g. 'egress', 'pause', 'Postgres', '10k MAU')..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-emerald-500/60 focus:outline-none"
            />
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-200 focus:border-emerald-500/60 focus:outline-none"
              aria-label="Sort tools"
            >
              <option value="score">Sort: Highest Free Tier Score</option>
              <option value="paid-low">Sort: Lowest Paid Entry</option>
              <option value="catches">Sort: Biggest Hidden Traps First</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-emerald-500 text-zinc-950"
                : "bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-zinc-700"
            }`}
          >
            All ({tools.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = tools.filter((t) => t.category === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {cat.shortName} ({count})
              </button>
            );
          })}
        </div>

        {/* Boolean toggles */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-zinc-800/70 pt-3.5 text-xs">
          <button
            type="button"
            onClick={() => setOnlyFreeTier((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium border transition cursor-pointer ${
              onlyFreeTier
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Has Free Tier
          </button>
          <button
            type="button"
            onClick={() => setOnlyCommercial((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium border transition cursor-pointer ${
              onlyCommercial
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Commercial OK on Free
          </button>
          <button
            type="button"
            onClick={() => setOnlyNoCard((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium border transition cursor-pointer ${
              onlyNoCard
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            No Credit Card Required
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="ml-auto inline-flex items-center gap-1 text-zinc-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-5 mb-4 flex items-center justify-between text-xs text-zinc-400">
        <span>
          Showing <strong className="text-white">{filteredTools.length}</strong> of {tools.length} audited cloud & SaaS tools
        </span>
        <span className="font-mono">Verified Dec 2026</span>
      </div>

      {/* Grid */}
      {filteredTools.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center">
          <p className="text-zinc-300 font-medium">No tools match your current filters.</p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-3 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </section>
  );
}
