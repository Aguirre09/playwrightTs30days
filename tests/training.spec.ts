import {test,expect} from '@playwright/test'

// Agrupación principal de pruebas para una funcionalidad o página
test.describe('Módulo de Autenticación SAUCE DEMO', () => {

  // Hook: Se ejecuta antes de cada test dentro de este bloque describe
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  // Caso de prueba 1
  test('debe iniciar sesión con credenciales válidas', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
        await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
         await page.getByRole('button', { name: 'Login' }).click();


  // Validamos redirección real al catálogo y visibilidad del título
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  // Caso de prueba 2
test('Debe mostrar error con contraseña incorrecta', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('clave_incorrecta');
    await page.getByRole('button', { name: 'Login' }).click();

    // SauceDemo expone el atributo data-test="error" para su banner de error
    const errorMessage = page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Username and password do not match');
  });

  // Hook opcional: Limpieza después de cada prueba
  test.afterEach(async ({ page }) => {
    // Lógica de cierre o limpieza si es necesaria
  });
});


test.describe('Módulo de Autenticación SAUCE DEMO, agregar dos productos', () => {
      // Hook: Se ejecuta antes de cada test dentro de este bloque describe
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        });
        
  test('Debe completar : agregar dos productos', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
        await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
         await page.getByRole('button', { name: 'Login' }).click();


  // Validamos redirección real al catálogo y visibilidad del título
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

      // Verificar que el ícono del carrito muestre 2 artículos
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
  });


}


    
);


test.describe('ERROR messages', () => {
      // Hook: Se ejecuta antes de cada test dentro de este bloque describe
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        });
        
  test('Show message error', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Username' }).fill('standard_user123');
        await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce123');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByRole('button', {name:'Dismiss error'})).toBeVisible()
  });


}


    
);