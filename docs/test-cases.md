# Test Case Dokümantasyonu

Bu dokümanda AutomationExercise.com E2E test senaryoları detaylı olarak tanımlanmıştır.

---

## TC-001: Geçerli Giriş (Valid Login)

| Alan | Değer |
|------|-------|
| **Dosya** | `login.spec.js` |
| **Önkoşullar** | Geçerli kullanıcı hesabı mevcut |
| **Öncelik** | Yüksek |

### Adımlar

| # | Adım | Beklenen Sonuç |
|---|------|----------------|
| 1 | Login sayfasına git | Login formu görünür |
| 2 | Geçerli e-posta ve şifre gir | Alanlar doldurulur |
| 3 | "Login" butonuna tıkla | Giriş işlemi başlar |
| 4 | Başarılı giriş kontrolü | "Logged in as [username]" veya Logout linki görünür |

### On Failure

- Hata durumunda otomatik screenshot alınır (`login-fail-*.png`)

---

## TC-002: Sepete Ürün Ekleme ve Checkout

| Alan | Değer |
|------|-------|
| **Dosya** | `cartCheckout.spec.js` |
| **Önkoşullar** | Geçerli kullanıcı ile giriş yapılmış olmalı |
| **Öncelik** | Yüksek |

### Adımlar

| # | Adım | Beklenen Sonuç |
|---|------|----------------|
| 1 | Login yap | Başarılı giriş |
| 2 | Products sayfasına git | Ürün listesi görünür |
| 3 | İlk ürünü sepete ekle | "Added!" modal veya benzeri onay görünür |
| 4 | Checkout'a devam et | Sepet sayfasına yönlendirilir |
| 5 | Ödeme bilgilerini doldur (isim, kart no, CVV, tarih) | Form doldurulur |
| 6 | "Place Order" tıkla | Sipariş gönderilir |
| 7 | Sipariş onayı kontrolü | Başarı mesajı görünür |

### Test Verileri

- **Kart:** 4111111111111111
- **CVV:** 123
- **Son Kullanma:** 12/2025

---

## TC-003: Full Flow (Login → Sepet → Checkout → Logout)

| Alan | Değer |
|------|-------|
| **Dosya** | `fullFlow.spec.js` |
| **Önkoşullar** | Yok (E2E akış testi) |
| **Öncelik** | Kritik |

### Adımlar

| # | Adım | Beklenen Sonuç |
|---|------|----------------|
| 1 | Login yap | Başarılı giriş |
| 2 | Ana sayfaya git, ilk ürünü sepete ekle | Ürün sepete eklenir |
| 3 | "View Cart" ile sepete git | Sepet içeriği görünür |
| 4 | Logout tıkla | Login linki görünür, oturum kapatılır |

### Notlar

- Her ana adımda screenshot alınır (`login.png`, `add_to_cart.png`, `cart.png`, `logout.png`)
- Reklam/overlay nedeniyle "View Cart" tıklaması yerine `page.goto(href)` kullanılır

---

## Tarayıcı Desteği

Tüm testler aşağıdaki projelerde çalıştırılır:

| Proje | Tarayıcı |
|-------|----------|
| chromium | Chrome / Edge |
| firefox | Firefox |
| webkit | Safari (WebKit) |

---

## Test Verisi ve Credentials

> ⚠️ **Güvenlik:** Gerçek credentials kodda sabit olmamalıdır. Sonraki adımda `.env` ile environment variable kullanımına geçilecektir.
