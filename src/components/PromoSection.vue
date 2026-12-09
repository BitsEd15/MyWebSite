<script setup>
import { navigationStorage } from '@/stores/navigation';
const navItems = navigationStorage();
const changeSection = ()=>{
    navItems.currentSection = 'Проекты'
}

</script>

<template>
    <div class="g-container">
        <div class="promo">
            <div class="promo__info">
                <h4 class="promo__info-title">ПЛАНИРОВАНИЕ / БИЗНЕС-АНАЛИТИКА / SUPPLY CHAIN</h4>
                <h4 class="promo__info-title">ПОРТФОЛИО / 2026</h4>
            </div>
            <div class="promo__desc">
                <router-link to="/projects" class="promo__desc-btn" @click="changeSection">
                    Смотреть портфолио ↗
                </router-link>
                <p class="promo__desc-text">
                    Ищу возможности развития в планировании (планирование продаж, планирование производства,
                    планирование цепей поставок),<br> работе с товарными запасами(производственными запасами),
                    <br>прогнозировании и бизнес-аналитике.
                </p>
            </div>
        </div>
    </div>
</template>

<style>
.promo {
    padding: 54px 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 30px;
}

.promo__info {
    display: flex;
    justify-content: space-between;
    gap: 16px;
}

.promo__info-title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 125%;
    color: #70716a;
}

.promo__desc {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px;
}

.promo__desc-btn {
    border-radius: 40px;
    padding: 22px 28px;
    max-width: 255px;
    height: 69px;
    background-color: rgb(243, 79, 44);
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;
    line-height: 125%;
    color: #fff;
    transition: background-color 0.2s ease, transform 0.2s ease;
    text-decoration: none;
}

.promo__desc-btn:hover {
    background-color: rgb(22, 148, 22);
}

.promo__desc-btn:active {
    transform: scale(0.97);
}

.promo__desc-text {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 17px;
    line-height: 125%;
    color: #70716a;
    text-align: left;
}

/* Планшет */
@media (max-width: 767px) {
    .promo {
        padding: 40px 0;
        gap: 24px;
    }

    .promo__info-title {
        font-size: 16px;
    }

    .promo__desc-text {
        font-size: 15px;
        max-width: 260px;
    }

    .promo__desc-btn {
        padding: 18px 24px;
        height: 60px;
        font-size: 15px;
        max-width: 220px;
    }
}

/* Смартфон */
@media (max-width: 480px) {
    .promo {
        padding: 32px 0;
        gap: 20px;
    }

    /* Заголовки в столбик */
    .promo__info {
        flex-direction: column;
        gap: 8px;
    }

    .promo__info-title {
        font-size: 14px;
    }

    /* Описание тоже в столбик */
    .promo__desc {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
    }

    .promo__desc-btn {
        width: 100%;
        max-width: 100%;
        height: 56px;
        font-size: 12px;
        padding: 16px 20px;
    }

    .promo__desc-text {
        font-size: 14px;
        max-width: 100%;
    }
}
</style>