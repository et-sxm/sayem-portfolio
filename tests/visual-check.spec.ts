import { test } from "@playwright/test";

test("capture hero screenshot", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "hero-desktop.png", fullPage: false });

  // Check canvas dimensions and Three.js scene
  const canvasInfo = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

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

  // Take a screenshot
  await page.screenshot({ path: "hero-full.png", fullPage: true });
});
