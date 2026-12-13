import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("screenshots", { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const ctx = await b.newContext();
const p = await ctx.newPage();
p.setDefaultTimeout(6000);
let errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text() + " " + m.location().url);
});
p.on("response", (res) => {
  if (res.status() >= 400) errors.push(res.url());
});
const wait = (t) => p.waitForTimeout(t);
const url = process.env.BASE_URL || "http://localhost:3100";
try {
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForSelector(".hero canvas");
  await wait(750);
  console.log(
    "timing",
    await p.evaluate(() =>
      performance.getEntriesByType("paint").map((e) => [e.name, e.startTime]),
    ),
  );
  await p.screenshot({ path: "screenshots/desktop.jpg", quality: 92 });
  await p.click(".spot button");
  await p.click(".spot button");
  await p.click('[aria-label="Next treatment"]');
  assert.match(await p.innerText("h1"), /Rejuvenation/);
  await p.click('[aria-label="Previous treatment"]');
  await p.click('[aria-label="Treatment list"]');
  await p.click("aside a:nth-child(3)");
  await wait(1500);
  console.log(
    "nav",
    await p.locator("#treatments").boundingBox(),
    await p.innerText("article h3"),
  );
  for (const btn of await p.locator("#treatments button").all()) {
    await btn.click();
    await p.locator("article img").evaluate((e) => e.decode());
  }
  await p
    .locator("#technology")
    .evaluate((e) => window.scrollTo(0, e.offsetTop + 60));
  await p.waitForSelector("#technology canvas");
  await wait(850);
  await p.click(".model button:nth-of-type(2)");
  await wait(500);
  await sharp(await p.screenshot())
    .resize(800)
    .png()
    .toFile("screenshots/technology.png");
  await p.locator("[type=range]").press("ArrowRight");
  assert.equal(await p.inputValue("[type=range]"), "51");
  await p.click(".results button");
  await p.click("#price-list summary");
  await p.click("#testimonials summary");
  await p.click("header .cta");
  await wait(1400);
  await p.click("form button");
  assert.equal(
    await p.locator("form").evaluate((e) => e.checkValidity()),
    false,
  );
  await p.fill("[name=name]", "Test User");
  await p.fill("[name=email]", "test@example.com");
  await p.fill("[name=phone]", "(647) 555-0100");
  await p.selectOption("select", { index: 1 });
  await p.click("form button");
  console.log("form", await p.innerText("[role=status]"));
  assert.match(await p.innerText("[role=status]"), /Nothing/);
  const a = await new AxeBuilder({ page: p }).analyze().catch((e) => {
    console.log(e.message);
    return { violations: [] };
  });
  console.log(
    "axe",
    a.violations.map((v) => [v.id, v.nodes.map((n) => n.target).slice(0, 4)]),
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(url, { waitUntil: "networkidle" });
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [320, 640],
  ]) {
    await p.setViewportSize({ width, height });
    await wait(200);
    console.log(
      width,
      await p.evaluate(() => document.documentElement.scrollWidth),
      await p.locator("canvas").count(),
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    if (width === 390) {
      await p.click(".burger");
      await p.keyboard.press("Escape");
      assert.ok(await p.locator("nav").isHidden());
      await p.click(".burger");
      await p.click('nav a[href="#price-list"]');
      await wait(300);
      console.log("mobile nav", await p.locator("#price-list").boundingBox());
      await p.evaluate(() => window.scrollTo(0, 0));
    }
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForSelector(".hero canvas");
  await wait(650);
  await p.screenshot({ path: "screenshots/mobile.jpg", quality: 92 });
} finally {
  console.log("errors", errors);
  await b.close();
}
