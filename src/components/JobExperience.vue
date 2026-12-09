<script setup>
import { jobsStorage } from '@/stores/jobs';
const jobsArray = jobsStorage()
</script>

<template>
    <div class="g-container">
        <div class="jobs-container">
            <div class="jobs">
                <p class="jobs__epilog">02 / ОПЫТ</p>
                <h2 class="jobs__title">Актуальный опыт работы</h2>
            </div>
            <div class="jobs__cards-container">
                <router-link v-for="job in jobsArray.jobsArr" :key="job.id" :to="`/jobs/${job.id}`" class="jobs__card">
                    <span class="jobs__card-number">0{{ job.id }}</span>
                    <div class="jobs__card-company">
                        <img class="jobs__logo" :src="job.logo" :alt="job.title">
                        <h5>{{ job.title }}</h5>
                    </div>
                    <h6 class="jobs__card-position">{{ job['job-title'] }}</h6>
                    <p class="jobs__card-period">{{ job.time_spent }}</p>
                </router-link>
            </div>
        </div>
    </div>
</template>
<style>
.jobs__logo {
    width: 30px;
    height: 30px;
    object-fit: contain;
}

.jobs__card-company {
    display: flex;
    gap: 6px;
    align-items: center;
}

.jobs__card-company h5 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 25px;
    line-height: 135%;
    color: #1d1e1c;
}

.jobs-container {
    display: flex;
    flex-direction: column;
    padding: 54px 0;
}

.jobs {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
}

.jobs__epilog {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #70716a;
    flex-shrink: 0;
}

.jobs__title {
    flex: 1;
    max-width: 1090px;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 48px;
    line-height: 135%;
    letter-spacing: -0.03em;
    color: #1d1e1c;
}

.jobs__cards-container {
    padding-top: 42px;
    display: flex;
    flex-direction: column;
}

.jobs__card {
    display: grid;
    grid-template-columns: 50px 1fr 1.3fr 120px;
    align-items: center;
    gap: 20px;

    border-top: 1px solid #dadbd2;
    padding: 26px 0;

    transition: all 0.2s ease;
    cursor: pointer;
    text-decoration: none;
}

.jobs__card:hover {
    background-color: rgba(29, 30, 28, 0.02);
    padding-left: 16px;
    padding-right: 16px;
    margin: 0 -16px;
}

.jobs__card-number {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 13px;
    line-height: 135%;
    color: #70716a;
}

.jobs__card-position {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 14px;
    line-height: 135%;
    color: #70716a;
}

.jobs__card-period {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;
    line-height: 135%;
    color: #70716a;
    text-align: right;
}

/* Планшет */
@media (max-width: 1000px) {
    .jobs-container {
        padding: 40px 0;
    }

    .jobs__title {
        font-size: 36px;
    }

    .jobs__card-company h5 {
        font-size: 20px;
    }

    .jobs__card {
        grid-template-columns: 40px 1fr 1.2fr 100px;
        gap: 16px;
        padding: 20px 0;
    }

    .jobs__card-period {
        font-size: 14px;
    }
}

/* Смартфон */
@media (max-width: 600px) {
    .jobs-container {
        padding: 32px 0;
    }

    .jobs {
        flex-direction: column;
        gap: 8px;
    }

    .jobs__title {
        font-size: 28px;
    }

    .jobs__cards-container {
        padding-top: 24px;
    }

    /* На мобилке — вертикальный стек */
    .jobs__card {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
        padding: 20px 0;
    }

    .jobs__card-company h5 {
        font-size: 18px;
    }

    .jobs__card-position {
        font-size: 13px;
    }

    .jobs__card-period {
        font-size: 13px;
        text-align: left;
    }

    .jobs__card:hover {
        padding-left: 0;
        padding-right: 0;
        margin: 0;
    }
}
</style>