import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const toolsPath = path.join(root, "src/data/tools.json");
const changelogPath = path.join(root, "src/data/changelog.json");

const VALID_CATEGORIES = new Set([
  "hosting",
  "databases",
  "auth",
  "email",
  "storage",
  "ai-apis",
  "automation",
]);

const tools = JSON.parse(fs.readFileSync(toolsPath, "utf8"));
const changelog = JSON.parse(fs.readFileSync(changelogPath, "utf8"));

const slugs = new Set();
const byCat = {};
let errors = 0;

for (const t of tools) {
  if (!t.slug || slugs.has(t.slug)) {
    console.error(`Duplicate or missing slug: ${t.slug}`);
    errors++;
  }
  slugs.add(t.slug);

  if (!VALID_CATEGORIES.has(t.category)) {
    console.error(`Invalid category for ${t.slug}: ${t.category}`);
    errors++;
  }
  byCat[t.category] = (byCat[t.category] || 0) + 1;

  if (!t.pricingUrl || !t.pricingUrl.startsWith("https://")) {
    console.error(`Invalid pricingUrl for ${t.slug}: ${t.pricingUrl}`);
    errors++;
  }

  if (typeof t.freeTierScore !== "number" || t.freeTierScore < 0 || t.freeTierScore > 10) {
    console.error(`Invalid freeTierScore for ${t.slug}: ${t.freeTierScore}`);
    errors++;
  }

  if (!Array.isArray(t.hiddenCatches) || t.hiddenCatches.length === 0) {
    console.error(`Missing hiddenCatches for ${t.slug}`);
    errors++;
  }
}

for (const c of changelog) {
  if (!slugs.has(c.toolSlug)) {
    console.error(`Changelog entry ${c.id} references unknown toolSlug: ${c.toolSlug}`);
    errors++;
  }
}

let comparisonPairs = 0;
for (const count of Object.values(byCat)) {
  comparisonPairs += (count * (count - 1)) / 2;
}

const totalStaticPages = 5 + Object.keys(byCat).length + tools.length + comparisonPairs;

if (errors > 0) {
  console.error(`\nValidation FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Data validation PASSED!`);
console.log(`- Tools: ${tools.length}`);
console.log(`- Categories: ${Object.keys(byCat).length}`);
console.log(`- Head-to-head comparison pages: ${comparisonPairs}`);
console.log(`- Changelog entries: ${changelog.length}`);
console.log(`- Total static SEO pages: ${totalStaticPages}`);
