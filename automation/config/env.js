/**
 * Test credentials ve config - process.env'den okunur.
 * .env dosyası yoksa veya eksikse hata verir.
 *
 * Kurulum: .env.example'ı .env olarak kopyalayıp doldurun.
 */
function requireEnv(name) {
    const val = process.env[name];
    if (!val) {
        throw new Error(
            `Eksik env değişkeni: ${name}. ` +
            `.env.example dosyasını .env olarak kopyalayıp değerleri doldurun.`
        );
    }
    return val;
}

module.exports = {
    testUser: {
        email: requireEnv('TEST_USER_EMAIL'),
        password: requireEnv('TEST_USER_PASSWORD'),
    },
    payment: {
        name: process.env.PAYMENT_NAME || 'Test User',
        cardNumber: process.env.PAYMENT_CARD_NUMBER || '4111111111111111',
        cvc: process.env.PAYMENT_CVC || '123',
        expMonth: process.env.PAYMENT_EXP_MONTH || '12',
        expYear: process.env.PAYMENT_EXP_YEAR || '2025',
    },
};
