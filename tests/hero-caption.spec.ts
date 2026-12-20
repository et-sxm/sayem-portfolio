import { expect, test } from "@playwright/test";

test("hero 3D panel has one caption and no overlapping pseudo-labels", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const panel = page.locator(".hero-art-panel");
  await expect(panel).toBeVisible();
  const result = await panel.evaluate((el) => {
    const before = getComputedStyle(el, "::before");
    const after = getComputedStyle(el, "::after");
    const captions = [...el.querySelectorAll(".hero-art-caption")].filter((node) => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
    });
    return {
      before: before.content,
      beforeDisplay: before.display,
      after: after.content,
      afterDisplay: after.display,
      captionCount: captions.length,
      captionText: captions.map((node) => node.textContent?.trim()),
    };
  });
  expect(result.before).toBe("none");
  expect(result.after).toBe("none");
  expect(result.captionCount).toBe(1);
});
