import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('LOG-01: login válido con standard_user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.iniciarSesion('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('LOG-02: clave incorrecta muestra error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.iniciarSesion('standard_user', '12345');

  await expect(login.mensajeError).toContainText(
    'Username and password do not match any user in this service'
  );
});