const { setWorldConstructor } = require('@cucumber/cucumber');

/**
 * Playwright sayfa oturumu senaryo başına CustomWorld üzerinde tutulur.
 */
class CustomWorld {
    constructor({ attach, parameters }) {
        this.attach = attach;
        this.parameters = parameters;
        this.browser = null;
        this.context = null;
        this.page = null;
        this.loginPage = null;
        this.productsPage = null;
        this.checkoutPage = null;
    }
}

setWorldConstructor(CustomWorld);
