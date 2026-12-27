import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { projects } from "../lib/projects";
import { nav, origin, profile } from "../lib/profile";
const routes = [
  "/",
  "/work",
  "/skills",
  "/about",
  "/experience",
  "/contact",
  "/work/professional",
  "/work/personal",
  "/work/internship",
  "/work/agents",
  "/work/enterprise",
  "/work/backend",
  "/work/fullstack",
  ...projects.map((p) => "/work/" + p.slug),
];
for (const [width, height] of [
  [320, 667],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [844, 390],
  [1180, 820],
  [640, 450],
]) {
  test(`responsive pages at ${width} × ${height}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (response) => {
      if (
        response.status() >= 400 &&
        response.url().startsWith("http://127.0.0.1:3040")
      ) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.setViewportSize({ width, height });
    for (const url of routes) {
      const resp = await page.goto(url);
      expect(resp?.status(), url).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).not.toHaveText(/\.$/);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        url,
      ).toBeLessThanOrEqual(width);
      if (url === "/") {
        if (width <= 930 && height > 500) {
          const brand = await page.locator(".bar .brand").boundingBox();
          const guide = await page.locator(".bot").boundingBox();
          const contact = await page.locator(".bar .dark").boundingBox();
          expect(brand!.x + brand!.width).toBeLessThanOrEqual(guide!.x);
          expect(guide!.x + guide!.width).toBeLessThanOrEqual(contact!.x);
        }
        for (const [name] of nav) {
          await expect(
            page
              .getByRole("navigation", { name: "Main", exact: true })
              .getByRole("link", { name, exact: true }),
          ).toBeInViewport({ ratio: 0.99 });
        }
        await expect(
          page.locator("header").getByRole("link", { name: "Get in touch" }),
        ).toBeInViewport();
        await expect(page.locator("#selected .card p").first()).toBeVisible();
        await expect(
          page.locator("main").getByText("Download Resume"),
        ).toBeVisible();
      }
    }
    expect(errors).toEqual([]);
  });
}
test("accessibility", async ({ page }) => {
  for (const url of [...routes.slice(0, 6), "/work/market-intelligence-os"]) {
    await page.goto(url);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect
      .soft(
        scan.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        url,
      )
      .toEqual([]);
  }
});
test("visible mobile navigation, skip link and keyboard skill links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto("/");
  await page.getByRole("link", { name: "Skip to content" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const skills = page
    .getByRole("navigation", { name: "Main", exact: true })
    .getByRole("link", { name: "Skills" });
  await skills.focus();
  await page.keyboard.press("Enter");
  await expect(skills).toHaveAttribute("aria-current", "page");
  await page.locator("summary").first().press("Enter");
  await page.getByText("Multilingual Voice AI Agents", { exact: true }).click();
  await expect(page.locator("h1")).toContainText(
    "Multilingual Voice AI Agents",
  );
});
test("filters and detail navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Explore work").click();
  await expect(page).toHaveURL(/#selected$/);
  await page.getByText(`View all ${projects.length} projects`).click();
  await expect(page.locator(".card")).toHaveCount(projects.length);
  await page.getByRole("link", { name: "Personal", exact: true }).click();
  await expect(page.locator(".card")).toHaveCount(
    projects.filter((p) => p.kind === "Personal").length,
  );
  await page.getByRole("link", { name: "Professional", exact: true }).click();
  await expect(page.locator(".card")).toHaveCount(
    projects.filter((p) => p.kind === "Professional").length,
  );
  await page.locator(".card").filter({ hasText: "TenderOS" }).click();
  await expect(page.getByRole("dialog")).toContainText("Troubleshooting");
  await page.getByText("Read case study").filter({ visible: true }).click();
  await expect(page.locator("h1")).toContainText("TenderOS");
  await page.getByText("Next project", { exact: false }).click();
  await expect(page.locator("h1")).toContainText(projects[2].name);
  await page.getByText("Next project", { exact: false }).click();
  await expect(page.locator("h1")).toContainText("Sales OS");
});
test("contact and download", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const phone = page.getByRole("link", {
    name: "Call Yash at " + profile.mobile,
  });
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", "tel:+917016484630");
  const downloading = page.waitForEvent("download");
  await page.locator("main").getByText("Download Resume").click();
  const download = await downloading;
  expect(download.suggestedFilename()).toBe(profile.resume.slice(1));
  expect(await download.failure()).toBeNull();
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", "tel:+917016484630");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    profile.email,
  );
  await expect(page.locator(".mail a")).toHaveAttribute(
    "href",
    "mailto:" + profile.email,
  );
});
test("links and site metadata", async ({ page, request }) => {
  const links = new Set<string>([
    "/sitemap.xml",
    "/robots.txt",
    "/opengraph-image.png",
  ]);
  for (const route of routes) {
    await page.goto(route);
    const canonical =
      route.startsWith("/work/") &&
      !projects.some((p) => "/work/" + p.slug === route)
        ? "/work"
        : route;
    expect(
      await page
        .locator('link[rel="canonical"]')
        .evaluate((link: HTMLLinkElement) => link.href),
    ).toBe(new URL(canonical, origin).href);
    await expect(
      page.locator('meta[property="og:description"]'),
    ).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );
    const paths = await page
      .locator("a")
      .evaluateAll((items) => items.map((a) => a.getAttribute("href") || ""));
    for (const href of paths) {
      expect(href).toBeTruthy();
      if (href.startsWith("/")) links.add(href);
      if (href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
    }
  }
  for (const href of links)
    expect((await request.get(href)).status(), href).toBe(200);
  expect((await request.get("/work/unknown")).status()).toBe(404);
});

test("project previews, keyboard and privacy", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.goto("/work");
  const dialog = page.getByRole("dialog");
  for (const project of projects) {
    const card = page.locator('.card[href="/work/' + project.slug + '"]');
    await card.click();
    await expect(dialog).toHaveAccessibleName(project.name);
    await expect(dialog).toContainText("My contribution");
    await expect(dialog).toContainText(project.stack[0]);
    const open = dialog.locator(".screen-open");
    await expect(open.locator("img")).toHaveAttribute(
      "src",
      "/screens/" + project.slug + ".webp",
    );
    await expect
      .poll(() =>
        open
          .locator("img")
          .evaluate((img: HTMLImageElement) => img.naturalWidth),
      )
      .toBeGreaterThan(0);
    if (project.kind !== "Personal")
      await expect(open).toContainText("Sample data");
    if (project.kind === "Professional") {
      await expect(dialog).toContainText("Private project");
      await expect(dialog.locator('[href*="github.com"]')).toHaveCount(0);
    }
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(card).toBeFocused();
  }
  await page.getByRole("link", { name: "Internship", exact: true }).click();
  await expect(page.locator(".card")).toHaveCount(
    projects.filter((p) => p.kind === "Internship").length,
  );
});

test("expand, zoom and close a screen in a preview and case study", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".card").first().click();
  const viewer = page.locator(".screen-viewer[open]");
  await page.locator(".preview[open] .screen-open").click();
  await expect(viewer).toBeVisible();
  await viewer.getByRole("button", { name: "Zoom in" }).click();
  expect(
    await viewer
      .locator(".screen-pan")
      .evaluate((el) => el.scrollWidth > el.clientWidth),
  ).toBe(true);
  await viewer.getByRole("button", { name: "Fit to screen" }).click();
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(page.locator(".preview[open] .screen-open")).toBeFocused();
  await page.getByRole("link", { name: "Read case study" }).click();
  await page.locator(".detail .screen-open").click();
  await viewer.getByRole("button", { name: "Close image" }).click();
  await expect(viewer).toHaveCount(0);
});

test("search, specialist filters and reset", async ({ page }) => {
  await page.goto("/work");
  const search = page.getByRole("searchbox");
  await search.fill("Graph RAG");
  await expect(page.locator(".card").first()).toContainText(
    "Market Intelligence",
  );
  await search.fill("absentXYZ");
  await expect(page.locator(".card")).toHaveCount(0);
  await page.getByRole("button", { name: "Clear search" }).first().click();
  await expect(page.locator(".card")).toHaveCount(projects.length);
  for (const label of ["Backend", "Enterprise", "AI agents", "Full-stack"]) {
    await page
      .getByRole("navigation", { name: "Filter projects" })
      .getByText(label, { exact: true })
      .click();
    await expect(page.locator(".card")).toHaveCount(
      projects.filter((p) =>
        p.topics.includes(
          label === "AI agents"
            ? "agents"
            : label.toLowerCase().replace("-", ""),
        ),
      ).length,
    );
  }
});
test("guide shortcuts, dragging, Escape and reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const bot = page.locator(".bot");
  const shortcuts = page.locator("#shortcuts");
  await expect(page.locator(".eyes")).toHaveCSS("animation-name", "none");
  await bot.press("Enter");
  await expect(shortcuts).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(shortcuts).toBeHidden();
  const box = await bot.boundingBox();
  await page.mouse.move(box!.x + 20, box!.y + 20);
  await page.mouse.down();
  await page.mouse.move(130, 240, { steps: 6 });
  await page.mouse.up();
  await expect(shortcuts).toBeHidden();
  expect((await bot.boundingBox())!.x).toBeLessThan(180);
  await bot.click();
  await shortcuts.getByText("Reset position").click();
  await bot.click();
  const file = page.waitForEvent("download");
  await shortcuts.getByText("Download Resume").click();
  expect((await file).suggestedFilename()).toBe(profile.resume.slice(1));
  for (const [label, url] of [
    ["Explore my projects", "/work"],
    ["View skills", "/skills"],
    ["Contact me", "/contact"],
  ]) {
    await bot.click();
    await shortcuts.getByText(label).click();
    await expect(page).toHaveURL(url);
  }
});
test("touch guide and project preview accessibility", async ({ browser }) => {
  const touch = await browser.newContext({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await touch.newPage();
  await page.goto("/");
  await page.locator(".bot").tap();
  await expect(page.locator("#shortcuts")).toBeVisible();
  await page.getByRole("button", { name: "Close guide" }).tap();
  await page.locator(".card").first().tap();
  await expect(page.getByRole("dialog")).toBeVisible();
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(scan.violations.map((v) => v.id)).toEqual([]);
  await page.getByRole("button", { name: "Close project" }).tap();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await touch.close();
});
test("home presents the priority projects and direct profile links", async ({
  page,
}) => {
  const priority = [
    "market-intelligence-os",
    "tenderos",
    "enterprise-erp",
    "sales-os",
  ];
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const featured = page.locator("#selected .card");
  expect(
    await featured.evaluateAll((cards) =>
      cards.map((card) => card.getAttribute("href")),
    ),
  ).toEqual(priority.map((id) => "/work/" + id));
  await expect(page.locator(".more-projects section a")).toHaveCount(
    projects.length - priority.length,
  );
  await expect(page.locator("#selected .section-head a")).toContainText(
    String(projects.length),
  );
  for (const [width, height] of [
    [320, 680],
    [390, 844],
    [1280, 720],
    [1366, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    if (width >= 1280) {
      for (const title of await featured.locator("h3").all())
        await expect(title).toBeInViewport({ ratio: 0.99 });
    }
    for (const item of await page.locator(".profile-links a").all())
      await expect(item).toBeInViewport({ ratio: 0.99 });
    const image = await page.locator(".photo").boundingBox();
    const links = await page.locator(".profile-links").boundingBox();
    expect(image!.y + image!.height).toBeLessThan(links!.y);
  }
  for (const slug of ["experience", "skills", "about"]) {
    await page.locator('.profile-links a[href="/' + slug + '"]').click();
    await expect(page).toHaveURL("/" + slug);
    await page.goBack();
  }
  await featured.nth(2).click();
  await expect(page.getByRole("dialog")).toContainText("modernization");
  await page.getByRole("dialog").getByRole("link").click();
  await expect(page).toHaveURL("/work/enterprise-erp");
  await page.locator(".phase-link").click();
  await expect(page).toHaveURL("/work/cpms");
});
