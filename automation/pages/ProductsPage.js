const { expect } = require('@playwright/test');

class ProductsPage {
    constructor(page) {
        this.page = page;
        this.searchInput = page.locator('input[name="search"]');
        this.searchButton = page.locator('button[id="submit_search"]');
        // /products sayfasında her ürün kartında "View Product" linki var.
        this.productLink = page.locator('a:has-text("View Product")').first();
        // /products listing ekranından direkt ekle (ürün detayındaki DOM değişebiliyor).
        this.addToCartFromListButton = page.locator('a:has-text("Add to cart"), button:has-text("Add to cart")').first();
        // "Add to cart" sonrası açılan modal içinde "View Cart" linki bulunuyor.
        this.viewCartLink = page.locator('a:has-text("View Cart")').first();
        this.proceedToCheckoutBtn = page.locator('a:has-text("Proceed To Checkout")');
    }

    async goto() {
        await this.page.goto('https://automationexercise.com/products', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async addFirstProductToCart() {
        // Ürün kartına hover (WebKit/Safari'de "Add to cart" butonu hover ile görünür)
        const firstProductCard = this.page.locator('.features_items .product-image-wrapper, .single-products').first();
        await firstProductCard.waitFor({ state: 'visible', timeout: 15000 });
        await firstProductCard.hover();
        await new Promise(r => setTimeout(r, 400)); // Overlay animasyonu (WebKit)
        await this.addToCartFromListButton.click();
        // Modalın açılmasını bekleyelim. Firefox'ta tıklama overlay/reklam tarafından engellenebiliyor,
        // bu yüzden href ile direkt navigasyon yapıyoruz (fullFlow ile aynı workaround).
        await this.viewCartLink.waitFor({ state: 'visible', timeout: 20000 });
        const href = await this.viewCartLink.getAttribute('href');
        const targetUrl = href
            ? new URL(href, 'https://automationexercise.com').toString()
            : 'https://automationexercise.com/view_cart';
        await this.page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
    }

    async proceedToCheckout() {
        await this.proceedToCheckoutBtn.waitFor({ state: 'visible', timeout: 20000 });
        await Promise.all([
            this.page.waitForLoadState('domcontentloaded').catch(() => {}),
            this.proceedToCheckoutBtn.click()
        ]);

        // Bazı akışlarda "Proceed To Checkout" doğrudan card formunu getirmeyip
        // "Review Your Order" sayfasına götürebiliyor. Bu durumda /payment adımına
        // geçmek için "Place Order" linkini tıklıyoruz.
        const nameOnCardInput = this.page.locator('input[data-qa="name-on-card"]');
        try {
            await nameOnCardInput.waitFor({ state: 'attached', timeout: 15000 });
            return;
        } catch (_) {
            // Review Your Order ekranında kart input'ları yoksa, reklam iframe pointer event
            // engellerinden bağımsız şekilde direkt /payment sayfasına gidelim.
            await this.page.goto('https://automationexercise.com/payment', {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            });
            await nameOnCardInput.waitFor({ state: 'attached', timeout: 60000 });
        }
    }
}

module.exports = { ProductsPage };