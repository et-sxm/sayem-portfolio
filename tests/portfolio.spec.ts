import { expect, test } from "@playwright/test";

test("portfolio renders correctly and passes responsiveness checks", async ({ page }) => {
  test.setTimeout(60000);
  await page.goto("/");
  await expect(page.locator("body")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ideas into working things.");
  // Match the navigation assertion to the active Playwright viewport project.
  if (test.info().project.name === "chromium-mobile") {
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  } else {
    const navWork = page.locator("nav a[href='#work']").first();
    await expect(navWork).toBeVisible();
  }

  // Check selected work section
  await expect(page.getByRole("heading", { name: "Selected Work" })).toBeVisible();
  await expect(page.locator("article").first()).toBeVisible();

  // Check no horizontal overflow
  const fitsViewport = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );
  expect(fitsViewport).toBe(true);
});

test("mobile navigation opens and closes correctly", async ({ page }) => {
  test.setTimeout(60000);
  // Set mobile viewport BEFORE navigation so the responsive CSS applies
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  // Mobile menu button should be visible (hidden on desktop via md:hidden)
  const menuButton = page.getByRole("button", { name: /menu/i });
  await expect(menuButton).toBeVisible({ timeout: 10000 });

  await menuButton.click();

  // Wait for mobile menu to appear (with generous timeout for hydration)
  const mobileMenu = page.locator("#mobile-menu");
  await expect(mobileMenu).toBeVisible({ timeout: 20000 });

  // Test keyboard navigation - Escape should close
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).not.toBeVisible({ timeout: 10000 });

  // Re-open and test link click
  const menuButton2 = page.getByRole("button", { name: /menu/i });
  await menuButton2.click();
  await expect(page.locator("#mobile-menu")).toBeVisible({ timeout: 10000 });

  const mobileWorkLink = page.locator("#mobile-menu a[href='#work']");
  await mobileWorkLink.click();
  await expect(page.locator("#mobile-menu")).not.toBeVisible({ timeout: 10000 });
});
