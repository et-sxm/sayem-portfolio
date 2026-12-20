import { expect, test } from "@playwright/test";

test("site-wide theme control switches every section and persists", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Switch entire site to light mode" });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("#work h2")).toHaveCSS("color", "rgb(34, 42, 32)");
  await expect(page.locator("#personality h2")).toHaveCSS("color", "rgb(39, 48, 36)");
  await expect(page.locator("#contact h3").first()).toHaveCSS("color", "rgb(41, 51, 38)");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch entire site to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("project capsule carousel responds to controls and keyboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".capsule-slide.is-active h3")).toHaveText("AI Cloud Infrastructure");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.locator(".capsule-slide.is-active h3")).toHaveText("Browser Extension");
  await page.locator(".capsule-stage").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".capsule-slide.is-active h3")).toHaveText("AI Video Studio");
  await page.getByRole("button", { name: "Previous project" }).click();
  await expect(page.locator(".capsule-slide.is-active h3")).toHaveText("Browser Extension");
});

test("capability dock responds to pointer and keyboard focus", async ({ page }) => {
  await page.goto("/");
  await page.locator(".dock-item").nth(1).hover();
  await expect(page.locator(".dock-detail h3")).toHaveText("Software");
  await page.locator(".dock-item").nth(2).focus();
  await expect(page.locator(".dock-detail h3")).toHaveText("Web Experiences");
});

test("theme control remains available on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Switch entire site to light mode" });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("#work")).toBeVisible();
});
