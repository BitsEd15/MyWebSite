<script setup>
import { useRouter } from 'vue-router'
import { navigationStorage } from '@/stores/navigation';

const router = useRouter()
const navItems = navigationStorage();


const handleNavigation = (section) => {
    navItems.changeSection(section)
    if (section === 'Главная') {
        router.push('/')
    } else if (section === 'Проекты') {
        router.push('/projects')
    }
}
</script>

<template>
    <div class="g-container">
        <div class="header">
            <h1 class="header__fio">Бицоев Эдуард Тамерланович</h1>
            <div class="header__container">
                <nav v-for="el in navItems.sectionsArr" :key="el" class="header__container-nav"
                    :class="{ 'header__container-nav-selected': el === navItems.currentSection }"
                    @click="handleNavigation(el)">
                    {{ el }}
                </nav>
                <button class="header__container-btn">
                    <a href="https://t.me/EdBitsoev" target="_blank">Связаться ↗</a>
                </button>
            </div>
        </div>
    </div>
</template>

<style>
.header {
    border-bottom: 1px solid #dadbd2;
    padding: 30px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.header__fio {
    font-family: var(--font-family);
    font-weight: 800;
    font-size: 38px;
    color: #1d1e1c;
}

.header__container {
    max-width: 327px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 0;
    gap: 16px;
}

.header__container-nav {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;
    line-height: 125%;
    color: #1d1e1c;
    cursor: pointer;
    border-radius: 8px;
    padding: 5px 10px;
    transition: all 0.2s ease;
    user-select: none;
}

.header__container-nav:hover {
    background-color: rgba(117, 245, 117, 0.15);
    color: #1d1e1c;
}



.header__container-nav-selected {
    border-radius: 8px;
    padding: 5px 10px;
    background-color: rgb(22, 148, 22);
    color: white;
}

.header__container-nav-selected:hover {
    background-color: rgb(100, 220, 100);
}

.header__container-btn {
    border: 1px solid #dadbd2;
    border-radius: 30px;
    padding: 13px 20px;
    max-width: 132px;
    height: 46px;
    background-color: transparent;
    cursor: pointer;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 14px;
    line-height: 125%;
    color: #1d1e1c;
    transition: background-color 0.2s ease, border-color 0.2s ease;
}

.header__container-btn:hover {
    background-color: #1d1e1c;
    border-color: #1d1e1c;
}

.header__container-btn:hover a {
    color: white;
}

.header__container-btn a {
    text-decoration: none;
    color: inherit;
    transition: color 0.2s ease;
}

/* Адаптив под планшеты */
@media (max-width: 767px) {
    .header {
        padding: 20px 0;
    }

    .header__container {
        max-width: 100%;
        gap: 12px;
    }

    .header__fio {
        font-size: 16px;
    }

    .header__container-nav {
        font-size: 13px;
    }

    .header__container-btn {
        padding: 10px 16px;
        height: 40px;
        font-size: 13px;
    }
}

/* Адаптив под смартфоны */
@media (max-width: 480px) {
    .header {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        padding: 16px 0;
    }

    .header__container {
        width: 100%;
        max-width: 100%;
        justify-content: space-between;
        padding: 0;
        gap: 8px;
    }

    .header__container-nav {
        font-size: 12px;
        padding: 4px 8px;
    }

    .header__container-btn {
        padding: 8px 14px;
        height: 36px;
        font-size: 12px;
        max-width: 110px;
    }
}
</style>