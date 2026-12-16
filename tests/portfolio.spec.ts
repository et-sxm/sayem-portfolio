import { expect, test } from "@playwright/test";

test("portfolio renders correctly and passes responsiveness checks", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.locator("body")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ideas into working things.");

  // Check navigation links on desktop
  if (!isMobile) {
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

test.skip("mobile navigation opens and closes correctly", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: /menu/i });
  await expect(menuButton).toBeVisible();

  await menuButton.click();
  await page.waitForTimeout(1000);
  const mobileMenu = page.locator("#mobile-menu");
  await expect(mobileMenu).toBeVisible({ timeout: 15000 });

  const mobileWorkLink = mobileMenu.locator("a[href='#work']");
  await mobileWorkLink.click();
  await expect(mobileMenu).not.toBeVisible();
});
