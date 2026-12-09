<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { jobsStorage } from '@/stores/jobs'

const route = useRoute()
const router = useRouter()
const jobsArray = jobsStorage()

const job = computed(() => {
    return jobsArray.jobsArr.find(j => j.id === Number(route.params.id))
})

const goBack = () => {
    router.push('/')
}
</script>

<template>
    <div class="g-container" v-if="job">
        <div class="job-detail">
            <button class="job-detail__back" @click="goBack">← Назад</button>

            <div class="job-detail__header">
                <div class="job-detail__company">
                    <img :src="job.logo" :alt="job.title" class="job-detail__logo">
                    <div>
                        <h1>{{ job.title }}</h1>
                        <p class="job-detail__position">{{ job['job-title'] }}</p>
                        <span class="job-detail__period">{{ job.time_spent }}</span>
                    </div>
                </div>
            </div>

            <div class="job-detail__content" v-if="job.responsibilities.length">
                <h3>Обязанности:</h3>
                <ul>
                    <li v-for="(resp, idx) in job.responsibilities" :key="idx">
                        {{ resp }}
                    </li>
                </ul>
            </div>

            <div class="job-detail__content" v-if="job.achievements.length">
                <h3>Достижения:</h3>
                <ul>
                    <li v-for="(ach, idx) in job.achievements" :key="idx">
                        {{ ach }}
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<style>
.job-detail {
    padding: 54px 0;
}

.job-detail__back {
    background: none;
    border: none;
    font-family: var(--font-family);
    font-size: 14px;
    color: #70716a;
    cursor: pointer;
    margin-bottom: 30px;
    transition: color 0.2s ease;
}

.job-detail__back:hover {
    color: #1d1e1c;
}

.job-detail__header {
    margin-bottom: 40px;
}

.job-detail__company {
    display: flex;
    gap: 16px;
    align-items: flex-start;
}

.job-detail__logo {
    width: 60px;
    height: 60px;
    object-fit: contain;
}

.job-detail__company h1 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 32px;
    line-height: 135%;
    color: #1d1e1c;
    margin-bottom: 8px;
}

.job-detail__position {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 18px;
    line-height: 135%;
    color: #70716a;
    margin-bottom: 8px;
}

.job-detail__period {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 14px;
    color: #70716a;
}

.job-detail__content {
    margin-bottom: 30px;
}

.job-detail__content h3 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #1d1e1c;
    margin-bottom: 16px;
}

.job-detail__content ul {
    list-style: none;
    padding: 0;
}

.job-detail__content li {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;
    line-height: 135%;
    color: #5e5f5a;
    padding-left: 20px;
    position: relative;
    margin-bottom: 12px;
}

.job-detail__content li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: #70716a;
}

/* Адаптив */
@media (max-width: 767px) {
    .job-detail {
        padding: 32px 0;
    }

    .job-detail__company h1 {
        font-size: 24px;
    }

    .job-detail__position {
        font-size: 16px;
    }

    .job-detail__logo {
        width: 50px;
        height: 50px;
    }

    .job-detail__content h3 {
        font-size: 18px;
    }

    .job-detail__content li {
        font-size: 14px;
    }
}

@media (max-width: 480px) {
    .job-detail__company {
        flex-direction: column;
        gap: 12px;
    }

    .job-detail__company h1 {
        font-size: 20px;
    }
}
</style>