/**
 * StackCliff Automated Weekly Pricing Auditor
 * -------------------------------------------
 * Runs via `npm run audit:pricing` (locally, via GitHub Actions cron, or Antigravity /schedule).
 *
 * What it does:
 * 1. Fetches every provider's official pricingUrl from src/data/tools.json.
 * 2. Strips HTML to clean text and verifies whether each tool's expected `auditAnchors`
 *    (e.g., "500 MB", "$25", "100 GB") still appear on the live pricing page.
 * 3. Updates `lastVerified` for tools whose anchors match cleanly.
 * 4. Writes a structured report to scripts/audit-report.json flagging any pricing changes
 *    or unreachable pages, and (if GEMINI_API_KEY is set) generates a suggested changelog
 *    summary + social post draft automatically!
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const toolsPath = path.join(root, "src/data/tools.json");
const snapshotPath = path.join(root, "scripts/.pricing-snapshots.json");
const reportPath = path.join(root, "scripts/audit-report.json");

const today = new Date().toISOString().slice(0, 10);
const tools = JSON.parse(fs.readFileSync(toolsPath, "utf8"));
const prevSnapshots = fs.existsSync(snapshotPath)
  ? JSON.parse(fs.readFileSync(snapshotPath, "utf8"))
  : {};

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithTimeout(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "StackCliff-PricingAuditor/1.0 (+https://stackcliff.com)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text };
  } catch (err) {
    return { ok: false, status: 0, error: String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function summarizeDriftWithGemini(tool, missingAnchors, pageExcerpt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const prompt = [
    `You are auditing the official pricing page of ${tool.name} (${tool.pricingUrl}).`,
    `Our database previously recorded: "${tool.freeLimitsSummary}" and paid entry "$${tool.paidStartsAt.monthlyUsd}/mo (${tool.paidStartsAt.planName})".`,
    `Expected pricing anchors no longer matched: ${missingAnchors.join(", ")}.`,
    `Inspect the live page excerpt below and reply in JSON with keys: {"changed": boolean, "impact": "worse"|"better"|"neutral", "headline": string, "summary": string, "socialPost": string}.`,
    `Excerpt:\n${pageExcerpt.slice(0, 6000)}`,
  ].join("\n\n");

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function run() {
  console.log(`Starting StackCliff pricing audit for ${tools.length} providers (${today})...\n`);
  const nextSnapshots = { ...prevSnapshots };
  const verified = [];
  const flagged = [];
  const fetchErrors = [];

  for (const tool of tools) {
    const result = await fetchWithTimeout(tool.pricingUrl);
    if (!result.ok) {
      fetchErrors.push({
        slug: tool.slug,
        name: tool.name,
        url: tool.pricingUrl,
        status: result.status,
        error: result.error || `HTTP ${result.status}`,
      });
      console.log(`[SKIP] ${tool.name} -> HTTP ${result.status || "ERR"}`);
      continue;
    }

    const cleanText = stripHtml(result.text);
    const lower = cleanText.toLowerCase();
    const hash = crypto.createHash("sha256").update(cleanText.slice(0, 25000)).digest("hex").slice(0, 16);

    const anchors = tool.auditAnchors || [];
    const missingAnchors = anchors.filter((a) => !lower.includes(a.toLowerCase()));
    const hashChanged = prevSnapshots[tool.slug] && prevSnapshots[tool.slug].hash !== hash;

    nextSnapshots[tool.slug] = { hash, checkedAt: today };

    if (missingAnchors.length === 0) {
      tool.lastVerified = today;
      verified.push(tool.slug);
      console.log(`[OK]   ${tool.name}${hashChanged ? " (page layout changed, anchors intact)" : ""}`);
    } else {
      const aiSummary = await summarizeDriftWithGemini(tool, missingAnchors, cleanText);
      flagged.push({
        slug: tool.slug,
        name: tool.name,
        pricingUrl: tool.pricingUrl,
        missingAnchors,
        aiSummary,
      });
      console.log(`[DIFF] ${tool.name} -> missing anchors: ${missingAnchors.join(", ")}`);
    }
  }

  fs.writeFileSync(toolsPath, JSON.stringify(tools, null, 2) + "\n");
  fs.writeFileSync(snapshotPath, JSON.stringify(nextSnapshots, null, 2) + "\n");
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        auditedAt: today,
        total: tools.length,
        verifiedCount: verified.length,
        flaggedCount: flagged.length,
        fetchErrorCount: fetchErrors.length,
        flagged,
        fetchErrors,
      },
      null,
      2
    ) + "\n"
  );

  console.log("\nAudit complete:");
  console.log(`- Verified intact: ${verified.length}`);
  console.log(`- Flagged for review: ${flagged.length}`);
  console.log(`- Fetch errors (JS-rendered / blocked): ${fetchErrors.length}`);
  console.log(`- Full report written to scripts/audit-report.json`);
}

run();
