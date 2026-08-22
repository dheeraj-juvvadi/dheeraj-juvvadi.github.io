import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const types = { ".css": "text/css", ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml" };
let requests = 0;
const server = createServer(async (request, response) => {
  try {
    const path = request.url === "/" ? "/index.html" : request.url.split("?")[0];
    const relativePath = normalize(decodeURIComponent(path)).replace(/^[/\\]+/, "");
    const file = await readFile(join(root, relativePath));
    requests += 1;
    response.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    response.end(file);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolveListener) => server.listen(0, "127.0.0.1", resolveListener));
const url = `http://127.0.0.1:${server.address().port}/`;

try {
  const documentSource = await readFile(join(root, "index.html"), "utf8");
  if (!documentSource.includes("<title>Dheeraj Chandra — Software Engineer</title>")) {
    throw new Error("Portfolio build is serving the wrong application shell.");
  }
  if (documentSource.includes("CLOUDNEXUS") || documentSource.includes("CloudNexus")) {
    throw new Error("SEPM login shell must not be deployed as the portfolio.");
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ reducedMotion: "reduce", viewportSize: { width: 1280, height: 800 } });
  const pageErrors = [];
  const failedRequests = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => failedRequests.push(`${request.url()} ${request.failure()?.errorText}`));
  await page.goto(url);
  if (!(await page.getByLabel("Primary").isVisible())) throw new Error("Primary navigation is not visible.");
  if ((await page.locator(".project-card").count()) !== 6) throw new Error("Expected six rendered projects.");
  if ((await page.locator(".card-link").count()) !== 7) throw new Error("Expected six source links and one live link.");
  if ((await page.locator("#contactMail").getAttribute("aria-label")) === null) throw new Error("Email link lacks an accessible name.");
  if ((await page.getAttribute("html", "lang")) !== "en") throw new Error("Document language must be English.");

  await page.mouse.move(20, 20);
  await page.locator(".nav-cta").hover();
  if (!(await page.locator(".nav-cta").isVisible())) throw new Error("Header action is not visible.");
  await page.keyboard.press("Tab");
  if (!(await page.locator(".skip-link:focus-visible").isVisible())) throw new Error("Skip link is not keyboard-visible.");
  await page.keyboard.press("Enter");
  await page.waitForURL(/#top/);

  const mobile = await browser.newPage({ viewportSize: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await mobile.goto(url);
  const navBox = await mobile.locator("header nav").boundingBox();
  if (!navBox || navBox.width < 100) throw new Error("Mobile navigation is unavailable.");
  await mobile.touchscreen.tap(320, 60);
  await mobile.waitForTimeout(100);
  if ((await mobile.locator("main").isVisible()) === false) throw new Error("Tap on horizontal navigation obscured content.");

  if (failedRequests.filter((request) => !request.includes("fonts.g")).length > 0) {
    throw new Error(`Local asset request failed:\n${failedRequests.join("\n")}`);
  }
  if (pageErrors.length) throw new Error(pageErrors.join("\n"));
  await browser.close();
} finally {
  server.close();
}

console.log(`Rendered interaction checks passed (${requests} local asset responses).`);
