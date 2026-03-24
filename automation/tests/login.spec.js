const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { testUser } = require('../config/env');

test('Valid login test with screenshot on failure', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.verifyLoginSuccess();
});