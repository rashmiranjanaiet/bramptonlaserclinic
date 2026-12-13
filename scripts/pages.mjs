import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const routes = [
  "/",
  "/treatments",
  "/clinical-studies",
  "/price-list",
  "/dermaloca-facials",
  "/gallery",
  "/testimonials",
  "/location",
];
const labels = [
  "Home",
  "Treatments",
  "Clinical Studies",
  "Price List",
  "Dermaloca Facials",
  "Gallery",
  "Testimonials",
  "Location",
];
const failures = [];
page.on("pageerror", (e) => failures.push(e.message));
for (let i = 0; i < routes.length; i++) {
  const response = await page.goto("http://localhost:3100" + routes[i], {
    waitUntil: "networkidle",
  });
  assert.equal(response.status(), 200);
  assert.ok((await page.title()).includes("Brampton Laser Clinic"));
  assert.equal(await page.locator("main h1").first().count(), 1);
  assert.equal(await page.locator("nav a.current").innerText(), labels[i]);
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth),
    1280,
  );
  console.log(routes[i], await page.locator("main h1").first().innerText());
}
for (let i = 0; i < routes.length; i++) {
  await page.goto("http://localhost:3100");
  await page.locator("nav a", { hasText: labels[i] }).first().click();
  assert.equal(new URL(page.url()).pathname, routes[i]);
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3100/treatments");
await page.locator(".burger").click();
await page.locator("nav a", { hasText: "Price List" }).click();
assert.equal(new URL(page.url()).pathname, "/price-list");
assert.equal(
  await page.evaluate(() => document.documentElement.scrollWidth),
  390,
);
await page.locator("header .cta").click();
assert.equal(new URL(page.url()).pathname, "/location");
assert.equal(await page.locator("#consultation form").count(), 1);
const sitemap = await (
  await page.request.get("http://localhost:3100/sitemap.xml")
).text();
for (const route of routes)
  assert.ok(
    sitemap.includes("bramptonlaserclinic.com" + (route === "/" ? "/" : route)),
  );
assert.deepEqual(failures, []);
assert.equal(
  await page
    .goto("http://localhost:3100/dermaloca-facials")
    .then((r) => r.status()),
  200,
);
assert.equal(await page.locator(".facial-item").count(), 5);
for (const photo of await page.locator(".facial-image img").all()) {
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate((img) => img.decode());
}
await page.goto("http://localhost:3100/gallery", {
  waitUntil: "domcontentloaded",
});
assert.ok((await page.locator("figure").count()) >= 230);
await page.goto("http://localhost:3100/clinical-studies", {
  waitUntil: "domcontentloaded",
});
assert.equal(await page.locator('a[href$=\".pdf\"]').count(), 39);
console.log(
  "All eight routes, 230+ gallery images, 39 PDFs, facial photos and navigation passed",
);
await browser.close();
