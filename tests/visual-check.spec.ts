import { test, expect } from "@playwright/test";

interface CanvasInfo {
  found: boolean;
  width: number;
  height: number;
  style: string;
  parentWidth: number | undefined;
  parentHeight: number | undefined;
  glSupported: boolean;
  canvasWidth: number;
  canvasHeight: number;
  heroWidth?: number;
  heroHeight?: number;
  containerWidth?: number;
  containerHeight?: number;
}

test("capture hero screenshot - desktop", async ({ page }) => {
  test.setTimeout(60000);
  test.skip(test.info().project.name !== "chromium-desktop", "Desktop screenshot belongs to the desktop project.");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "hero-desktop.png", fullPage: false });

  // Check canvas dimensions and Three.js scene
  const canvasInfo = await page.evaluate((): CanvasInfo => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false, width: 0, height: 0, style: "", parentWidth: undefined, parentHeight: undefined, glSupported: false, canvasWidth: 0, canvasHeight: 0 };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

    // Check hero section
    const heroSection = document.querySelector("section:has(canvas)");
    const heroRect = heroSection?.getBoundingClientRect();
    const heroContainer = document.querySelector('.aspect-square, [style*="aspect"]');
    const containerRect = heroContainer?.getBoundingClientRect();

    return {
      found: true,
      width: rect.width,
      height: rect.height,
      style: canvas.style.cssText,
      parentWidth: canvas.parentElement?.getBoundingClientRect().width,
      parentHeight: canvas.parentElement?.getBoundingClientRect().height,
      glSupported: !!gl,
      canvasWidth: canvas.width,
      canvasHeight: canvas.height,
      heroWidth: heroRect?.width,
      heroHeight: heroRect?.height,
      containerWidth: containerRect?.width,
      containerHeight: containerRect?.height,
    };
  });
  console.log("Canvas info:", JSON.stringify(canvasInfo, null, 2));

  // Assert canvas exists and is visible
  expect(canvasInfo.found).toBe(true);
  expect(canvasInfo.width).toBeGreaterThan(0);
  expect(canvasInfo.height).toBeGreaterThan(0);
  expect(canvasInfo.glSupported).toBe(true);

  // Canvas should fill its parent within reasonable tolerance (test environment may have different sizing)
  if (canvasInfo.parentWidth !== undefined && canvasInfo.parentHeight !== undefined) {
    // Allow reasonable tolerance for test environment differences
    expect(Math.abs(canvasInfo.width - canvasInfo.parentWidth)).toBeLessThanOrEqual(2);
    expect(Math.abs(canvasInfo.height - canvasInfo.parentHeight)).toBeLessThanOrEqual(2);
  }

  // Drawing buffer should be appropriate for DPR - canvas width/height is the drawing buffer
  // The drawing buffer should be at least as large as the CSS dimensions (accounting for DPR)
  // For DPR > 1, the drawing buffer should be larger than CSS dimensions
  expect(canvasInfo.canvasWidth).toBeGreaterThanOrEqual(canvasInfo.width);
  expect(canvasInfo.canvasHeight).toBeGreaterThanOrEqual(canvasInfo.height);

  // Take a screenshot - just the viewport
  await page.screenshot({ path: "hero-desktop-full.png", fullPage: false });
});

test("capture hero screenshot - mobile", async ({ page }) => {
  test.setTimeout(60000);
  test.skip(test.info().project.name !== "chromium-mobile", "Mobile screenshot belongs to the mobile project.");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "hero-mobile.png", fullPage: false });

  const canvasInfo = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false, width: 0, height: 0, style: "", parentWidth: undefined, parentHeight: undefined, glSupported: false, canvasWidth: 0, canvasHeight: 0 };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

    const heroContainer = document.querySelector('.aspect-square, [style*="aspect"]');
    const containerRect = heroContainer?.getBoundingClientRect();

    return {
      found: true,
      width: rect.width,
      height: rect.height,
      style: canvas.style.cssText,
      parentWidth: canvas.parentElement?.getBoundingClientRect().width,
      parentHeight: canvas.parentElement?.getBoundingClientRect().height,
      glSupported: !!gl,
      canvasWidth: canvas.width,
      canvasHeight: canvas.height,
      containerWidth: containerRect?.width,
      containerHeight: containerRect?.height,
    };
  });
  console.log("Mobile Canvas info:", JSON.stringify(canvasInfo, null, 2));

  expect(canvasInfo.found).toBe(true);
  expect(canvasInfo.width).toBeGreaterThan(0);
  expect(canvasInfo.height).toBeGreaterThan(0);
  expect(canvasInfo.glSupported).toBe(true);

  if (canvasInfo.parentWidth !== undefined && canvasInfo.parentHeight !== undefined) {
    // Allow reasonable tolerance for test environment differences
    expect(Math.abs(canvasInfo.width - canvasInfo.parentWidth)).toBeLessThanOrEqual(2);
    expect(Math.abs(canvasInfo.height - canvasInfo.parentHeight)).toBeLessThanOrEqual(2);
  }

  // Drawing buffer should be appropriate for DPR
  expect(canvasInfo.canvasWidth).toBeGreaterThanOrEqual(canvasInfo.width);
  expect(canvasInfo.canvasHeight).toBeGreaterThanOrEqual(canvasInfo.height);

  await page.screenshot({ path: "hero-mobile-full.png", fullPage: false });
});
