import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(join(root, "index.html"), "utf8");
const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);

for (const reference of references) {
  if (/^(?:[a-z][a-z\d+\-.]*:|#|\/\/)/i.test(reference)) continue;
  const pathname = decodeURIComponent(new URL(reference, "https://example.test").pathname);
  await readFile(join(root, pathname));
}

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
for (const fragment of references.filter((reference) => reference.startsWith("#"))) {
  const id = fragment.slice(1);
  if (!ids.has(id)) throw new Error(`Missing anchor target: #${id}`);
}

console.log(`Checked ${references.length} document references.`);
