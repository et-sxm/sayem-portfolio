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
}

test("check hydration warnings and canvas rendering - desktop", async ({ page }) => {
  test.setTimeout(60000);
  test.skip(test.info().project.name !== "chromium-desktop", "Desktop hydration check belongs to the desktop project.");
  await page.setViewportSize({ width: 1440, height: 900 });
  // Capture console messages
  const consoleMessages: string[] = [];
  page.on("console", msg => {
    consoleMessages.push(`[${msg.type()}] ${msg.text()}`);
  });

  page.on("pageerror", error => {
    consoleMessages.push(`[pageerror] ${error.message}`);
  });

  await page.goto("/");
  await page.waitForLoadState("networkidle");

  // Wait a bit for hydration
  await page.waitForTimeout(1000);

  // Check for hydration warnings
  const hydrationWarnings = consoleMessages.filter(m =>
    m.includes("hydrat") || m.includes("Hydrat") || m.includes("mismatch") || m.includes("Mismatch")
  );

  console.log("All console messages:", consoleMessages);
  console.log("Hydration warnings:", hydrationWarnings);

  // Assert no application-originated hydration warnings
  expect(hydrationWarnings).toHaveLength(0);

  // Check canvas
  const canvasInfo = await page.evaluate((): CanvasInfo => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false, width: 0, height: 0, style: "", parentWidth: undefined, parentHeight: undefined, glSupported: false, canvasWidth: 0, canvasHeight: 0 };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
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
    };
  });
  console.log("Canvas info:", JSON.stringify(canvasInfo, null, 2));

  // Assert canvas exists and is visible
  expect(canvasInfo.found).toBe(true);
  expect(canvasInfo.width).toBeGreaterThan(0);
  expect(canvasInfo.height).toBeGreaterThan(0);
  expect(canvasInfo.glSupported).toBe(true);

  // Canvas should fill its parent within 2 pixels
  if (canvasInfo.parentWidth !== undefined && canvasInfo.parentHeight !== undefined) {
    expect(Math.abs(canvasInfo.width - canvasInfo.parentWidth)).toBeLessThanOrEqual(2);
    expect(Math.abs(canvasInfo.height - canvasInfo.parentHeight)).toBeLessThanOrEqual(2);
  }

  // Drawing buffer should be appropriate for DPR
  expect(canvasInfo.canvasWidth).toBeGreaterThanOrEqual(canvasInfo.width);
  expect(canvasInfo.canvasHeight).toBeGreaterThanOrEqual(canvasInfo.height);

  // Take screenshot
  await page.screenshot({ path: "hydration-check-desktop.png", fullPage: true });
});

test("check hydration warnings and canvas rendering - mobile", async ({ page }) => {
  test.setTimeout(60000);
  test.skip(test.info().project.name !== "chromium-mobile", "Mobile hydration check belongs to the mobile project.");
  await page.setViewportSize({ width: 390, height: 844 });
  const consoleMessages: string[] = [];
  page.on("console", msg => {
    consoleMessages.push(`[${msg.type()}] ${msg.text()}`);
  });
  page.on("pageerror", error => {
    consoleMessages.push(`[pageerror] ${error.message}`);
  });

  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(1000);

  // Check for hydration warnings
  const hydrationWarnings = consoleMessages.filter(m =>
    m.includes("hydrat") || m.includes("Hydrat") || m.includes("mismatch") || m.includes("Mismatch")
  );

  console.log("All console messages:", consoleMessages);
  console.log("Hydration warnings:", hydrationWarnings);

  // Assert no application-originated hydration warnings
  expect(hydrationWarnings).toHaveLength(0);

  // Check canvas
  const canvasInfo = await page.evaluate((): CanvasInfo => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false, width: 0, height: 0, style: "", parentWidth: undefined, parentHeight: undefined, glSupported: false, canvasWidth: 0, canvasHeight: 0 };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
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
    };
  });
  console.log("Mobile Canvas info:", JSON.stringify(canvasInfo, null, 2));

  expect(canvasInfo.found).toBe(true);
  expect(canvasInfo.width).toBeGreaterThan(0);
  expect(canvasInfo.height).toBeGreaterThan(0);
  expect(canvasInfo.glSupported).toBe(true);

  if (canvasInfo.parentWidth !== undefined && canvasInfo.parentHeight !== undefined) {
    expect(Math.abs(canvasInfo.width - canvasInfo.parentWidth)).toBeLessThanOrEqual(2);
    expect(Math.abs(canvasInfo.height - canvasInfo.parentHeight)).toBeLessThanOrEqual(2);
  }

  // Drawing buffer should be appropriate for DPR
  expect(canvasInfo.canvasWidth).toBeGreaterThanOrEqual(canvasInfo.width);
  expect(canvasInfo.canvasHeight).toBeGreaterThanOrEqual(canvasInfo.height);

  // Take screenshot
  await page.screenshot({ path: "hydration-check-mobile.png", fullPage: true });
});
