// automation/pages/LoginPage.js
const { expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('input[data-qa="login-email"]');
        this.passwordInput = page.locator('input[data-qa="login-password"]');
        this.loginButton = page.locator('button[data-qa="login-button"]');

        // DÜZELTME: 'text=Logged in as' bazen birden fazla gizli element bulabiliyor. 
        // Navbar içindeki liste öğesini (li) hedeflemek en sağlam yöntemdir.
        this.loggedInText = page.locator('li:has-text("Logged in as")');
        // Başarılı girişte navbar üzerinde görünen en güvenilir gösterge.
        this.logoutLink = page.locator('a[href="/logout"]');
        // Başarısız girişte çıkan genel hata mesajlarını yakalayalım.
        this.loginError = page.locator('div.alert-danger, p:has-text("incorrect"), p:has-text("Invalid")').first();
    }

    async goto() {
        // Sayfanın DOM içeriğinin tamamen yüklenmesini bekliyoruz
        await this.page.goto('https://automationexercise.com/login', { waitUntil: 'domcontentloaded' });
    }

    async login(email, password) {
        // Inputların hazır olduğundan emin olalım
        await this.emailInput.waitFor({ state: 'visible' });
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        // Login sonrası sayfaya/DOM’a geçiş olabileceği için yük durumu yakalayalım.
        await Promise.all([
            this.page.waitForLoadState('domcontentloaded').catch(() => {}),
            this.loginButton.click()
        ]);
    }

    async safeScreenshot(path) {
        // Test timeout yüzünden tarayıcı kapanmış olabiliyor.
        try {
            if (this.page && !this.page.isClosed()) {
                await this.page.screenshot({ path, fullPage: true });
            }
        } catch (e) {
            // Screenshot başarısız olabilir; asıl hatayı gizlemeyelim.
        }
    }

    async verifyLoginSuccess() {
        try {
            // Başarılı login göstergeleri (site bazen geç yüklenebiliyor):
            // - Navbar'daki "Logout" linki
            // - Navbar'daki "Logged in as ..." metni
            // Önce Logout'u deniyoruz; olmazsa Logged in as'e düşelim.
            try {
                await expect(this.logoutLink).toBeAttached({ timeout: 30000 });
                return;
            } catch (_) {
                await expect(this.loggedInText).toBeAttached({ timeout: 30000 });
            }
        } catch (error) {
            // Ekran görüntüleri klasörünü oluştur
            const screenshotsDir = path.join(__dirname, '../tests/screenshots');
            if (!fs.existsSync(screenshotsDir)) {
                fs.mkdirSync(screenshotsDir, { recursive: true });
            }

            // Dosya ismine tarih ekleyerek aynı anda koşan testlerin çakışmasını önleyelim
            const timestamp = new Date().getTime();
            const screenshotPath = path.join(screenshotsDir, `login-fail-${timestamp}.png`);

            await this.safeScreenshot(screenshotPath);

            // Login gerçekten başarısız mı (ör. yanlış credential) bunu test çıktısına yazalım.
            try {
                const msg = await this.loginError.textContent();
                if (msg && msg.trim().length > 0) {
                    throw new Error(`Login failed: ${msg.trim()}`);
                }
            } catch (_) {
                // error locator okunamazsa orijinal hatayı fırlatalım.
            }

            throw error;
        }
    }

    async isLoggedIn() {
        // Beklemeden sadece o anki durumu döner
        return await this.loggedInText.isVisible();
    }
}

module.exports = { LoginPage };