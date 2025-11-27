import { test, expect } from "@playwright/test";

test("map loads with header and tiles", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("AOI Creation")).toBeVisible();

  const map = page.locator(".leaflet-container");
  await expect(map).toBeVisible();

  const tiles = map.locator("img.leaflet-tile");
  await expect(tiles.first()).toBeVisible();
});
