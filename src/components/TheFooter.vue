<script setup>

</script>

<template>
    <div class="footer">
        <div class="footer-content g-container">
            <h2 class="footer__title">РАССМАТРИВАЮ ПРЕДЛОЖЕНИЯ О РАБОТЕ</h2>
            <div class="footer_dop-info">
                <div class="footer_links-container">
                    <a class="footer_links" href="tel:+79154027144">+7 (915) 402-71-44</a>
                    <a class="footer_links" href="mailto:e.bitsoeff@yandex.ru" target="_blank">e.bitsoeff@yandex.ru</a>
                </div>


                <div class="footer_dop-info-scm">
                    <a href="https://t.me/EdBitsoev" target="_blank" rel="noopener noreferrer">
                        <img src="/public/telegram-icon-telegram-social-media-logo-free-png.webp" alt="Telegram">
                    </a>
                    <a href="https://wa.me/79154027144" target="_blank" rel="noopener noreferrer">
                        <img src="/public/Platform=WhatsApp, Color=Negative.svg" alt="Whatsup">
                    </a>
                </div>
            </div>
            <p class="footer__footer">© 2026 Бицоев Эдуард Тамерланович</p>
        </div>
    </div>
</template>

<style>
.footer {
    background-color: #1d1e1c;
    padding: 30px 0;
}

.footer-content {
    display: flex;
    flex-direction: column;
    ;
}

.footer__title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;
    line-height: 135%;
    color: #60b83b;
}

.footer_dop-info {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.footer_links-container {
    display: flex;
    justify-content: space-between;
    gap: 16px;
}

.footer_links {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;
    line-height: 135%;
    color: #f8f7f3;
    text-decoration: none;
    transition: color 0.2s ease;
}

.footer_links:hover {
    color: #60b83b;
}

.footer_links:active {
    color: #60b83b;
}

.footer_dop-info-scm {
    display: flex;
    justify-content: center;
    gap: 15px;
}

.footer_dop-info-scm a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    transition: background-color 0.2s ease;
}

.footer_dop-info-scm a:hover {
    background-color: rgba(255, 255, 255, 0.08);
}

.footer_dop-info-scm img {
    width: 25px;
    height: 25px;
}

.footer__footer {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 12px;
    line-height: 135%;
    color: #b4b5ab;
}

/* Планшет */
@media (max-width: 767px) {
    .footer {
        padding: 24px 0;
    }

    .footer-content {
        gap: 16px;
    }

    .footer__title {
        font-size: 14px;
    }

    .footer_links {
        font-size: 18px;
    }
}

/* Смартфон */
@media (max-width: 480px) {
    .footer {
        padding: 20px 0;
    }

    .footer-content {
        gap: 14px;
    }

    .footer__title {
        font-size: 13px;
        line-height: 140%;
    }

    .footer_dop-info {
        gap: 14px;
    }

    /* Ссылки в столбик, чтобы не переполняли экран */
    .footer_links-container {
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }

    .footer_links {
        font-size: 12px;
        text-align: center;
    }

    .footer_dop-info-scm {
        gap: 10px;
    }

    .footer_dop-info-scm img {
        width: 22px;
        height: 22px;
    }

    .footer__footer {
        font-size: 11px;
        text-align: center;
    }
}
</style>