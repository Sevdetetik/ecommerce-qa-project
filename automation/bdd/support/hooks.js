const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

setDefaultTimeout(120 * 1000);

Before(async function () {
    this.browser = await chromium.launch({
        headless: !!process.env.CI,
    });
    this.context = await this.browser.newContext({
        viewport: { width: 1280, height: 720 },
    });
    this.page = await this.context.newPage();
    this.loginPage = null;
    this.productsPage = null;
    this.checkoutPage = null;
});

After(async function () {
    if (this.context) {
        await this.context.close();
    }
    if (this.browser) {
        await this.browser.close();
    }
});
