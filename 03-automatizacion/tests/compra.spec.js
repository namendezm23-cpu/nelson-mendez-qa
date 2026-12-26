import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.beforeEach(async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.iniciarSesion('standard_user', 'secret_sauce');
});
test('CAR-01: agregar un producto actualiza el contador', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('CAR-04: quitar un producto desde el carrito', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('CHK-01: checkout sin nombre muestra error', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="lastName"]').fill('Mendez');
  await page.locator('[data-test="postalCode"]').fill('1111');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
});

test('CHK-05: compra completa muestra la confirmación', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Nelson');
  await page.locator('[data-test="lastName"]').fill('Mendez');
  await page.locator('[data-test="postalCode"]').fill('1111');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});