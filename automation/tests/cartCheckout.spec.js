const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { testUser, payment } = require('../config/env');

test('Add product to cart and checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1️⃣ Login
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.verifyLoginSuccess();

    // 2️⃣ Products sayfasına git ve ilk ürünü ekle
    await productsPage.goto();
    await productsPage.addFirstProductToCart();
    await productsPage.proceedToCheckout();

    // 3️⃣ Checkout ve payment
    await checkoutPage.fillPaymentDetails(
        payment.name,
        payment.cardNumber,
        payment.cvc,
        payment.expMonth,
        payment.expYear
    );
    await checkoutPage.placeOrder();
    await checkoutPage.verifyOrderSuccess();
});