const { expect } = require('@playwright/test');

class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
        this.cardNumberInput = page.locator('input[data-qa="card-number"]');
        this.cvcInput = page.locator('input[data-qa="cvc"]');
        this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
        this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
        this.payButton = page.locator('button[id="submit"]');
        this.successMessage = page.locator('text=Order Placed!');
    }

    async fillPaymentDetails(name, card, cvc, month, year) {
        // Paralel koşulda ödeme formu geç yüklenebiliyor; her alanı önce görünür bekleyelim.
        await this.nameOnCardInput.waitFor({ state: 'visible', timeout: 20000 });
        await this.cardNumberInput.waitFor({ state: 'visible', timeout: 20000 });
        await this.cvcInput.waitFor({ state: 'visible', timeout: 20000 });
        await this.expiryMonthInput.waitFor({ state: 'visible', timeout: 20000 });
        await this.expiryYearInput.waitFor({ state: 'visible', timeout: 20000 });

        await this.nameOnCardInput.fill(name);
        await this.cardNumberInput.fill(card);
        await this.cvcInput.fill(cvc);
        await this.expiryMonthInput.fill(month);
        await this.expiryYearInput.fill(year);
    }

    async placeOrder() {
        await this.payButton.waitFor({ state: 'visible', timeout: 20000 });
        await this.payButton.click();
    }

    async verifyOrderSuccess() {
        await expect(this.successMessage).toBeVisible({ timeout: 10000 });
    }
}

module.exports = { CheckoutPage };