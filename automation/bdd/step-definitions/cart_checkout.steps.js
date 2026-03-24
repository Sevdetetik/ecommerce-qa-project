const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { testUser, payment } = require('../../config/env');

Given('I am logged in as a valid user', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.goto();
    await this.loginPage.login(testUser.email, testUser.password);
    await this.loginPage.verifyLoginSuccess();
});

Given('I open the products listing page', async function () {
    this.productsPage = new ProductsPage(this.page);
    await this.productsPage.goto();
});

When('I add the first available product to the cart', async function () {
    if (!this.productsPage) {
        this.productsPage = new ProductsPage(this.page);
    }
    await this.productsPage.addFirstProductToCart();
});

When('I proceed to checkout from the cart page', async function () {
    if (!this.productsPage) {
        this.productsPage = new ProductsPage(this.page);
    }
    await this.productsPage.proceedToCheckout();
});

When('I pay with test card details', async function () {
    this.checkoutPage = new CheckoutPage(this.page);
    await this.checkoutPage.fillPaymentDetails(
        payment.name,
        payment.cardNumber,
        payment.cvc,
        payment.expMonth,
        payment.expYear
    );
});

When('I place the order', async function () {
    await this.checkoutPage.placeOrder();
});

Then('I should see order placed confirmation', async function () {
    await this.checkoutPage.verifyOrderSuccess();
});
