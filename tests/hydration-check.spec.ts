import { test, expect } from "@playwright/test";

test("check hydration warnings and canvas rendering", async ({ page }) => {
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
  
  // Check canvas
  const canvasInfo = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { found: false };
    const rect = canvas.getBoundingClientRect();
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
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
  
  // Take screenshot
  await page.screenshot({ path: "hydration-check.png", fullPage: true });
  
  // Check for hydration warnings
  if (hydrationWarnings.length > 0) {
    console.log("HYDRATION WARNINGS FOUND:", hydrationWarnings);
  } else {
    console.log("No hydration warnings detected");
  }
});
