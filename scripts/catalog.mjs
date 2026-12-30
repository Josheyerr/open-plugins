// Rebuilds the catalog table in README.md from every plugins/<category>/<plugin>/plugin.json.
// Usage: node scripts/catalog.mjs          write the table
//        node scripts/catalog.mjs --check  fail if the table is out of date
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const START = "<!-- catalog:start -->";
const END = "<!-- catalog:end -->";
const FIELDS = ["name", "status", "summary", "version", "minecraft", "license", "author"];
const STATUSES = ["placeholder", "beta", "stable"];
const ORDER = ["admin", "economy", "gameplay", "chat", "world", "utility"];

const folders = (path) =>
  readdirSync(path, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
const rank = (c) => (ORDER.includes(c) ? ORDER.indexOf(c) : ORDER.length);
const cell = (text) => text.replace(/\|/g, "\\|").replace(/</g, "&lt;").replace(/\s+/g, " ").trim();
const title = (text) => text[0].toUpperCase() + text.slice(1);

const errors = [];
const rows = [];
const categories = folders(join(root, "plugins")).sort((a, b) => rank(a) - rank(b));

for (const category of categories) {
  for (const id of folders(join(root, "plugins", category))) {
    const path = `plugins/${category}/${id}`;
    let info;
    try {
      info = JSON.parse(readFileSync(join(root, path, "plugin.json"), "utf8"));
    } catch (error) {
      errors.push(`${path}/plugin.json: ${error.message}`);
      continue;
    }
    const missing = FIELDS.filter((f) => typeof info[f] !== "string" || !info[f].trim());
    if (missing.length) {
      errors.push(`${path}/plugin.json: missing ${missing.join(", ")}`);
      continue;
    }
    if (!STATUSES.includes(info.status)) {
      errors.push(`${path}/plugin.json: status must be ${STATUSES.join(", ")}`);
      continue;
    }
    const icon = existsSync(join(root, `assets/${category}.svg`))
      ? `<img src="assets/${category}.svg" width="40" alt="">`
      : "";
    rows.push(
      info.status === "placeholder"
        ? `| ${icon} | **${title(category)}** | [Empty slot](${path}) | Waiting for a plugin | – | – |`
        : `| ${icon} | **${title(category)}** | [${cell(info.name)}](${path}) ${cell(info.version)} | ${cell(info.summary)} | ${cell(info.minecraft)} | ${title(info.status)} |`,
    );
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const table = [
  "| | Category | Plugin | What it does | Minecraft | Status |",
  "| :-: | --- | --- | --- | --- | --- |",
  ...rows,
].join("\n");

const file = join(root, "README.md");
const readme = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const from = readme.indexOf(START);
const to = readme.indexOf(END);
if (from < 0 || to < from) {
  console.error("README.md is missing the catalog markers.");
  process.exit(1);
}
const next = `${readme.slice(0, from + START.length)}\n${table}\n${readme.slice(to)}`;

if (process.argv.includes("--check")) {
  if (next !== readme) {
    console.error("Catalog is out of date. Run: node scripts/catalog.mjs");
    process.exit(1);
  }
  console.log("Catalog is up to date.");
} else {
  writeFileSync(file, next);
  console.log(`Catalog updated: ${rows.length} entries.`);
}
