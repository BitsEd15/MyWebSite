<script setup>
import { skillsStorage } from '@/stores/skills'
const skillsArray = skillsStorage()

</script>

<template>
    <div class="about-background">
        <div class="g-container">
            <div class="about">
                <div class="about__epilog">
                    01 / О СЕБЕ
                </div>
                <div class="about__desc">
                    <p class="about__desc-text">
                        Специалист направления Supply Chain/Планирование с опытом работы более 5 лет.<br><br>
                        Ключевые компетенции:<br>
                        распределение запасов между распределительными центрами и магазинами, контроль оборачиваемости и
                        доступности товара на полке;
                        формирование товарных матриц для новых торговых точек и участие в их открытии;
                        прогнозирование продаж (кратко- и среднесрочное) на основе анализа исторических данных;
                        бизнес-анализ: сбор и формализация требований, построение аналитических моделей, выявление
                        инсайтов
                        из данных и подготовка рекомендаций для принятия управленческих решений;
                        автоматизация бизнес-процессов и отчетности, разработка решений для оптимизации операционной
                        деятельности.<br><br>
                        Инструменты: SAP, 1С:Предприятие 8, Excel на продвинутый уровень (сводные таблицы, сложные
                        формулы,
                        работа с большими массивами данных), BI-системы (уверенный пользователь: построение дашбордов,
                        анализ показателей, визуализация данных).
                        Образование: РЭУ им. Плеханова, бакалавриат («Макроэкономическое планирование и
                        прогнозирование») и
                        магистратура («Экономический консалтинг»), обе ступени — на бюджетной основе.
                    </p>
                </div>
            </div>
            <div class="aboout_tags" >
                <div class="aboout_tags-technical">
                    <button class="about__desc-btn" v-for="skill in skillsArray.skillsArr[0].skills" :key="skill">
                        {{ skill }}
                    </button>
                </div>
                <div class="aboout_tags-bussines">
                    <button class="about__desc-btn" v-for="skill in skillsArray.skillsArr[1].skills" :key="skill">
                        {{ skill.toUpperCase() }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
<style>
.about-background {
    padding: 54px 0;
    background-color: #eeeee7;
}

.about {
    display: flex;
    justify-content: space-between;
    gap: 40px;
    margin-bottom: 30px;
}

.about__epilog {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #70716a;
    flex-shrink: 0;
}

.about__desc {
    flex: 1;
    max-width: 1090px;
}

.about__desc-text {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;
    line-height: 135%;
    color: #5e5f5a;
}

.aboout_tags {
    padding-top: 15px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    justify-content: center;
    align-items: center;
}

.aboout_tags-technical,
.aboout_tags-bussines {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
}

.aboout_tags-technical button,
.aboout_tags-bussines button {
    border: none;
    border-radius: 30px;
    padding: 9px 16px;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 12px;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.aboout_tags-technical button {
    background-color: rgba(117, 245, 117, 0.15);
}

.aboout_tags-bussines button {
    font-weight: 600;
    font-size: 11px;
    background-color: rgba(243, 79, 44, 0.15);
}

.about__desc-btn:hover {
    transform: scale(1.05);
}

/* Планшет */
@media (max-width: 1023px) {
    .about-background {
        padding: 40px 0;
    }

    .about {
        flex-direction: column;
        gap: 20px;
        margin-bottom: 24px;
    }

    .about__epilog {
        font-size: 18px;
    }

    .about__desc-text {
        font-size: 15px;
    }

    .aboout_tags-technical button,
    .aboout_tags-bussines button {
        padding: 8px 14px;
        font-size: 11px;
    }

    .aboout_tags-bussines button {
        font-size: 10px;
    }
}

/* Смартфон */
@media (max-width: 480px) {
    .about-background {
        padding: 32px 0;
    }

    .about {
        gap: 16px;
        margin-bottom: 20px;
    }

    .about__epilog {
        font-size: 16px;
    }

    .about__desc-text {
        font-size: 14px;
        line-height: 140%;
    }

    .aboout_tags {
        gap: 12px;
    }

    .aboout_tags-technical button,
    .aboout_tags-bussines button {
        padding: 7px 12px;
        font-size: 10px;
    }

    .aboout_tags-bussines button {
        font-size: 9px;
    }
}
</style>