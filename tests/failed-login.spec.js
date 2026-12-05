const { test, expect } = require('@playwright/test');

test('Неуспешная авторизация: неверный формат email', async ({ page }) => {

  await page.goto('https://netology.ru/?modal=sign_in');
  await page.screenshot({ path: 'screenshots/invalid-1-start.png' });

  await page.locator('div').filter({ hasText: /^Другие способы входа$/ }).first().click();
  await page.screenshot({ path: 'screenshots/invalid-2-other-methods.png' });


  await page.getByText('Войти по почте').click();
  await page.screenshot({ path: 'screenshots/invalid-3-email-form.png' });


  await page.getByPlaceholder('Email').fill('invalid-email');
  await page.getByPlaceholder('Пароль').fill('some-password-123');
  await page.screenshot({ path: 'screenshots/invalid-4-filled-form.png' });


  await page.getByTestId('login-submit-btn').click();


  const errorMessage = page.getByText('Неверный email');
  await expect(errorMessage).toBeVisible();
  await page.screenshot({ path: 'screenshots/invalid-5-error.png' });
});