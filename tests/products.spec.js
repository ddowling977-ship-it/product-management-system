const { test, expect } = require("@playwright/test");

test("Products page displays laptop products", async ({ page }) => {
  await page.goto("http://localhost:3000/products");

  await expect(page.getByRole("heading", {
    name: "Products"
  })).toBeVisible();

  await expect(page.getByText("Inspiron 15")).toBeVisible();
  await expect(page.getByText("ThinkPad E14")).toBeVisible();
});

test("Add Product page displays the form", async ({ page }) => {
  await page.goto("http://localhost:3000/add-product");

  await expect(page.getByRole("heading", {
    name: "Add Product"
  })).toBeVisible();

  await expect(page.getByPlaceholder("Enter product name")).toBeVisible();
  await expect(page.getByPlaceholder("Enter price")).toBeVisible();
});