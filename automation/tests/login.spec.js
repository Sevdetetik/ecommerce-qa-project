// automation/tests/login.spec.js
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Valid login test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('sevdetteik@gmail.com', 'Muaysise123.');
    await loginPage.verifyLoginSuccess();
});