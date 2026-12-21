import { expect, test } from "@playwright/test";

test("mobile layouts do not widen the document or allow sideways page scrolling", async ({ page }) => {
  for (const width of [360, 375, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await page.waitForTimeout(500);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document, `document overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.body, `body overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});

test("exploring panel spotlight responds to touch/pointer input", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const panel = page.locator(".about-glow-panel");
  await panel.scrollIntoViewIfNeeded();
  const box = await panel.boundingBox();
  if (!box) throw new Error("Exploring panel is not visible");
  await panel.evaluate((element) => {
    const target = element as HTMLElement;
    const rect = target.getBoundingClientRect();
    target.dispatchEvent(new PointerEvent("pointerdown", {
      bubbles: true,
      pointerType: "touch",
      clientX: rect.left + rect.width * .72,
      clientY: rect.top + rect.height * .28,
    }));
  });
  await expect(panel).toHaveAttribute("data-spot-active", "true");
  const state = await panel.evaluate((element) => {
    const target = element as HTMLElement;
    const style = getComputedStyle(target, "::before");
    return {
      x: parseFloat(target.style.getPropertyValue("--spot-x")),
      y: parseFloat(target.style.getPropertyValue("--spot-y")),
      glowOpacity: Number(style.opacity),
      glowBackground: style.backgroundImage,
    };
  });
  expect(state.x).toBeCloseTo(72, 3);
  expect(state.y).toBeCloseTo(28, 3);
  expect(state.glowOpacity).toBeGreaterThan(0);
  expect(state.glowBackground).not.toBe("none");
});
