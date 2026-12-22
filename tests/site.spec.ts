import { expect, test } from "@playwright/test";

test("main pages render, images load and layouts fit the screen", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [route, title] of [
    ["/", "Journey Your Dream Destination"],
    ["/about-us", "About Us"],
    ["/tour-packages", "Tour Packages"],
    ["/tour-blogs", "Tour Blogs"],
    ["/contact", "Contact"],
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(metrics.content, `horizontal overflow on ${route}`).toBeLessThanOrEqual(
      metrics.width + 1,
    );
    const images = page.locator("img");
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test("destination tabs, keyboard controls and sorting work", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".tour-card")).toHaveCount(3);
  await page.getByRole("tab", { name: "Agra", exact: true }).click();
  await expect(page.locator(".tour-card")).toHaveCount(2);
  await page.getByLabel("Sort packages").selectOption("price-low");
  await expect(page.locator(".tour-card h3").first()).toHaveText("One Day");
  await page.getByRole("tab", { name: "Agra", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Rajasthan" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator(".tour-card")).toHaveCount(1);
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "Delhi", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("destination links apply the correct package filter", async ({ page }) => {
  await page.goto("/");
  await page.locator(".destination-card").nth(1).click();
  await expect(page).toHaveURL(/destination=Agra/);
  await expect(page.getByRole("tab", { name: "Agra", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator(".tour-card")).toHaveCount(2);
});

test("booking validates inputs and prepares the correct WhatsApp enquiry", async ({ page }) => {
  await page.goto("/tour-packages");
  await page.getByRole("button", { name: "Book Now", exact: true }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Prepare My Enquiry" }).click();
  await expect(dialog.getByLabel("Your name")).toBeFocused();
  await dialog.getByLabel("Your name").fill("Demo Traveler");
  await dialog.getByLabel("Travel date").fill("2027-06-15");
  await dialog.getByLabel("Travelers", { exact: true }).selectOption("3");
  await dialog.getByLabel("Anything else?").fill("Please share available hotel options.");
  await dialog.getByRole("button", { name: "Prepare My Enquiry" }).click();
  await expect(dialog.getByRole("heading", { name: "Your enquiry is ready" })).toBeVisible();
  const link = await dialog
    .getByRole("link", { name: /Continue on WhatsApp/ })
    .getAttribute("href");
  expect(decodeURIComponent(link || "")).toContain("2 Nights 3 Days Delhi Tour");
  expect(decodeURIComponent(link || "")).toContain("Travelers: 3");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("all six tour detail routes and missing tours work", async ({ page }) => {
  await page.goto("/tour-packages");
  const links = await page
    .locator(".tour-photo")
    .evaluateAll((els) => els.map((el) => el.getAttribute("href")!));
  expect(links).toHaveLength(6);
  for (const link of links) {
    const response = await page.goto(link);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Places You’ll Explore" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Book Now", exact: true })).toBeVisible();
  }
  const missing = await page.goto("/tour-packages/not-a-tour");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page Not Found" })).toBeVisible();
});

test("review controls select the next review", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Show review 1" }).click();
  await page.getByRole("button", { name: "Next review" }).click();
  await expect(page.locator(".review-card strong")).toHaveText("Abhishek");
  await page.getByRole("button", { name: "Previous review" }).click();
  await expect(page.locator(".review-card strong")).toHaveText("Mridul");
});

test("navigation marks the current page and mobile menu closes", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toHaveCount(0);
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: "About Us" }),
    ).toHaveAttribute("aria-current", "page");
  }
  await expect(page).toHaveURL(/about-us/);
});

test("reduced motion leaves all sections readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const section of await page.locator("[data-reveal]").all()) {
    await expect(section).toHaveCSS("opacity", "1");
  }
});

test("small phone and tablet widths have no horizontal overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "The desktop browser checks additional widths.");
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/about-us", "/tour-packages", "/contact"]) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});
