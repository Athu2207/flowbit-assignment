import { test, expect } from "@playwright/test";

test("AOI sidebar item can be selected", async ({ page }) => {
  await page.addInitScript(() => {
    const aois = [
      {
        id: "test-aoi-1",
        name: "Test AOI",
        description: "Seeded from Playwright",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        geometry: {
          type: "Point",
          coordinates: [[7.5, 51.5]],
        },
      },
    ];
    window.localStorage.setItem("aoi-map:aois", JSON.stringify(aois));
  });

  await page.goto("/");

  const button = page.getByTestId("aoi-item-test-aoi-1");
  await expect(button).toBeVisible();

  await button.click();
  await expect(button).toHaveClass(/border-emerald-500/);
});
