# E-Commerce QA Automation Project

[![Playwright Tests](https://github.com/Sevdetetik/ecommerce-qa-project/actions/workflows/playwright.yml/badge.svg)](https://github.com/Sevdetetik/ecommerce-qa-project/actions/workflows/playwright.yml)

AutomationExercise.com üzerinde **end-to-end (E2E)** test otomasyonu. Page Object Model (POM) ve Playwright kullanılarak geliştirilmiştir.

## Teknolojiler

- **Playwright** – Cross-browser test otomasyonu
- **Node.js** – Runtime ortamı
- **Page Object Model** – Bakımı kolay, tekrar kullanılabilir test yapısı
- **Cucumber (BDD)** – Gherkin özellik dosyaları + step definitions (aynı POM sınıflarını kullanır)

## Test Kapsamı

| Senaryo | Açıklama | Dosya |
|--------|----------|-------|
| Login | Geçerli/geçersiz giriş, screenshot on failure | `login.spec.js` |
| Sepet & Checkout | Ürün ekleme, ödeme formu, sipariş onayı | `cartCheckout.spec.js` |
| Full Flow | Login → Sepete Ekle → Checkout → Logout | `fullFlow.spec.js` |

**Tarayıcılar:** Chromium, Firefox, WebKit

## Kurulum

```bash
npm install
npx playwright install --with-deps
```

### Credential ayarı (.env)

Testler için login ve ödeme bilgileri **environment variable** ile sağlanır. Gerçek veriler kodda tutulmaz.

1. `.env.example` dosyasını `.env` olarak kopyalayın:
   ```bash
   # Windows
   copy .env.example .env

   # Linux / Mac
   cp .env.example .env
   ```
2. `.env` dosyasını açıp `TEST_USER_EMAIL` ve `TEST_USER_PASSWORD` değerlerini kendi AutomationExercise.com hesabınızla doldurun.

**CI/CD (GitHub Actions):** Repo → Settings → Secrets and variables → Actions → "New repository secret" ile `TEST_USER_EMAIL`, `TEST_USER_PASSWORD` (ve isterseniz `PAYMENT_*`) ekleyin.

## Testleri Çalıştırma

```bash
# Tüm testler (3 tarayıcı)
npm test

# Sadece Chromium / Firefox / WebKit
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Tarayıcıyı görünür modda çalıştır (debug için)
npm run test:headed

# İnteraktif UI modu (adım adım izleme)
npm run test:ui

# Belirli bir test dosyası
npx playwright test automation/tests/login.spec.js

# BDD: Cucumber senaryoları (Gherkin) — Chromium tek worker, .env gerekir
npm run test:bdd
```

### Cucumber (BDD)

- **Özellik dosyaları:** `automation/bdd/features/*.feature`
- **Adım tanımları:** `automation/bdd/step-definitions/`
- **Playwright oturumu:** `automation/bdd/support/hooks.js` (senaryo başına tarayıcı)
- HTML rapor örneği: `npm run test:bdd -- --format html:cucumber-report.html` → `cucumber-report.html`

## Raporlama

Testler **iki rapor** üretir:

| Rapor | Komut | Açıklama |
|-------|-------|----------|
| **Playwright HTML** | `npx playwright show-report` | Varsayılan; test sonrası otomatik |
| **Allure** | `npm run report:allure` sonra `npm run report:allure:open` | Detaylı grafik rapor (Java gerekir) |

Allure raporu için önce test çalıştırın, sonra:
```bash
npm run report:allure
npm run report:allure:open
```

## CI/CD

GitHub Actions ile her `push` ve `pull_request`'te otomatik test çalışır.

- **Workflow:** `.github/workflows/playwright.yml`
- **Badge:** README'deki yeşil/kırmızı durum rozeti
- **Rapor:** Test başarısız olursa HTML rapor ve screenshot/video artifact olarak saklanır

## Proje Yapısı

```
automation/
├── bdd/
│   ├── features/         # Gherkin (.feature)
│   ├── step-definitions/ # Given/When/Then
│   └── support/          # World + Playwright hooks
├── config/
│   └── env.js      # Credentials (.env'den okunur)
├── pages/          # Page Object sınıfları (LoginPage, ProductsPage, CheckoutPage)
├── tests/          # Test senaryoları
└── screenshots/    # Hata durumunda alınan ekran görüntüleri
docs/
└── test-cases.md   # Test senaryoları dokümantasyonu
```

## Dokümantasyon

- **[Test Case Dokümantasyonu](docs/test-cases.md)** – Tüm test senaryolarının adımları, beklenen sonuçlar ve notlar

## Lisans

ISC
