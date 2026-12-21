import { expect, test } from "@playwright/test";

test("desktop viewport selects the desktop sculpture motion profile", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".hero-canvas-shell")).toHaveAttribute("data-motion-profile", "desktop");
  await expect(page.locator(".hero-canvas canvas")).toBeVisible();
});

test("desktop sculpture continuously rotates while idle", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const canvas = page.locator(".hero-canvas canvas");
  await expect(canvas).toHaveAttribute("data-motion-sample", /\d+/);
  const first = Number(await canvas.getAttribute("data-rotation-y"));
  await page.waitForTimeout(700);
  const second = Number(await canvas.getAttribute("data-rotation-y"));
  expect(second - first).toBeGreaterThan(0.7);
});

test("reduced-motion preference softens but does not freeze rotation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await expect(page.locator(".hero-canvas-shell")).toHaveAttribute("data-reduced-motion", "true");
  const canvas = page.locator(".hero-canvas canvas");
  await expect(canvas).toHaveAttribute("data-motion-sample", /\d+/);
  const first = Number(await canvas.getAttribute("data-rotation-y"));
  await page.waitForTimeout(900);
  const second = Number(await canvas.getAttribute("data-rotation-y"));
  expect(second - first).toBeGreaterThan(0.15);
});
