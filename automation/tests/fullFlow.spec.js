// automation/tests/fullFlow.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { testUser } = require('../config/env');
const path = require('path');
const fs = require('fs');

test('Full Flow Test: Login → Add to Cart → Checkout → Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1️⃣ Login
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.verifyLoginSuccess();
    await page.screenshot({ path: 'automation/tests/screenshots/login.png', fullPage: true });

    // 2️⃣ Product seç ve sepete ekle
    await page.goto('https://automationexercise.com/', { timeout: 60000, waitUntil: 'domcontentloaded' });

    // İlk ürünün locator'ı
    const firstProduct = page.locator('.features_items .product-image-wrapper').first();

    // Hover ile "Add to Cart" butonunu görünür yap
    await firstProduct.hover();

    // "Add to Cart" butonunu seç ve tıkla (force ile)
    const firstProductAddBtn = firstProduct.locator('a:has-text("Add to cart")').first();
    // Bazı durumlarda modal animasyonu gecikebildiği için Continue Shopping'a bağımlı kalmayacağız.
    await firstProductAddBtn.click();

    await page.screenshot({ path: 'automation/tests/screenshots/add_to_cart.png', fullPage: true });

    // 3️⃣ Checkout
    // "Added!" modal açıkken header'daki linke tıklamak overlay nedeniyle engellenebiliyor.
    // Bu yüzden modal içindeki "View Cart" linkini tıklıyoruz.
    const viewCartInModal = page.locator('a:has-text("View Cart")').first();
    await expect(viewCartInModal).toBeVisible({ timeout: 15000 });
    // Tıklama reklam/overlay tarafından pointer events engellendiği için bazen fail oluyor.
    // Bu yüzden link href'iyle direkt navigasyon yapıyoruz.
    const href = await viewCartInModal.getAttribute('href');
    const targetUrl = href
        ? new URL(href, 'https://automationexercise.com').toString()
        : 'https://automationexercise.com/view_cart';
    await page.goto(targetUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    await expect(page.locator('.cart_info')).toBeVisible({ timeout: 15000 });
    await page.screenshot({ path: 'automation/tests/screenshots/cart.png', fullPage: true });

    // 4️⃣ Logout
    const logoutBtn = page.locator('a:has-text("Logout")');
    await logoutBtn.click();
    await expect(page.locator('a:has-text("Login")')).toBeVisible({ timeout: 15000 });
    await page.screenshot({ path: 'automation/tests/screenshots/logout.png', fullPage: true });
});