const { test, expect } = require('@playwright/test');
const { email, password } = require('../user');

test('Успешная авторизация (появление капчи)', async ({ page }) => {

  await page.goto('https://netology.ru/?modal=sign_in');
  await page.screenshot({ path: 'screenshots/valid-1-start.png' });


  await page.locator('div').filter({ hasText: /^Другие способы входа$/ }).first().click();
  await page.screenshot({ path: 'screenshots/valid-2-other-methods.png' });


  await page.getByText('Войти по почте').click();
  await page.screenshot({ path: 'screenshots/valid-3-email-form.png' });


  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Пароль').fill(password);
  await page.screenshot({ path: 'screenshots/valid-4-filled-form.png' });


  await page.getByTestId('login-submit-btn').click();


  const captcha = page
    .locator('[data-testid="advanced-iframe"]')
    .contentFrame()
    .locator('div')
    .filter({ hasText: /^Yandex SmartCaptcha$/ });

  await expect(captcha).toBeVisible({ timeout: 10000 });
  await page.screenshot({ path: 'screenshots/valid-5-captcha.png' });
});