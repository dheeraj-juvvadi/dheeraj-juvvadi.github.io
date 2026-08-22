import { readFile } from "node:fs/promises";
import { access, readFile as readData } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(join(root, "index.html"), "utf8");
const requirements = [
  "<!DOCTYPE html>",
  'lang="en"',
  "<title>",
  '<meta name="viewport"',
  "<main",
  "<nav",
  'aria-label="Primary"',
  "skip-link"
];

for (const requirement of requirements) {
  if (!html.includes(requirement)) throw new Error(`Document/accessibility requirement missing: ${requirement}`);
}

await access(join(root, "assets/js/data.js"));
for (const requiredFact of [
  "Avionics Anomaly Detection",
  "Accident Detection & Analysis",
  "MedInv",
  "Frontend Developer"
]) {
  if (!(await readData(join(root, "assets/js/data.js"), "utf8")).includes(requiredFact)) {
    throw new Error(`Resume fact missing from data source: ${requiredFact}`);
  }
}

console.log("Document structure and accessibility markers verified.");
