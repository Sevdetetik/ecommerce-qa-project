const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../../pages/LoginPage');
const { testUser } = require('../../config/env');

Given('I open the Automation Exercise login page', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.goto();
});

When('I sign in with valid test credentials', async function () {
    await this.loginPage.login(testUser.email, testUser.password);
});

Then('I should see successful login', async function () {
    await this.loginPage.verifyLoginSuccess();
});
