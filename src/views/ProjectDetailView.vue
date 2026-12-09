<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { projectsStorage } from '@/stores/projects'

const route = useRoute()
const router = useRouter()
const projectsArray = projectsStorage()

const project = computed(() => {
    return projectsArray.projectsArr.find(p => p.id === Number(route.params.id))
})

const goBack = () => {
    router.push('/projects')
}
</script>

<template>
    <div class="g-container" v-if="project">
        <div class="project-detail">
            <button class="project-detail__back" @click="goBack">← Назад к портфолио</button>

            <div class="project-detail__header">
                <div class="project-detail__title-block">
                    <span class="project-detail__number">0{{ project.id }}</span>
                    <h1>{{ project.title }}</h1>
                </div>
                <p class="project-detail__short-desc">{{ project.short_desc }}</p>
            </div>

            <div class="project-detail__main-img">
                <img :src="project.card_img" :alt="project.title">
            </div>

            <div class="project-detail__content" v-if="project.full_description.length">
                <h3>Описание:</h3>
                <ul>
                    <li v-for="(desc, idx) in project.full_description" :key="idx">
                        {{ desc }}
                    </li>
                </ul>
            </div>

            <div class="project-detail__instruments" v-if="project.instruments.length">
                <h3>Инструменты:</h3>
                <div class="project-detail__instruments-list">
                    <span class="project-detail__instrument-tag" v-for="(inst, idx) in project.instruments" :key="idx">
                        {{ inst }}
                    </span>
                </div>
            </div>

            <div class="project-detail__gallery" v-if="project.all_imgs.length > 1">
                <h3>Скриншоты:</h3>
                <div class="project-detail__gallery-grid">
                    <img v-for="(img, idx) in project.all_imgs" :key="idx" :src="img"
                        :alt="`${project.title} - скриншот ${idx + 1}`" class="project-detail__gallery-img">
                </div>
            </div>

            <div class="project-detail__link">
                <a :href="project.link" target="_blank" rel="noopener noreferrer" class="project-detail__link-btn">
                    Открыть проект ↗
                </a>
            </div>
        </div>
    </div>
</template>

<style>
.project-detail {
    padding: 54px 0;
}

.project-detail__back {
    background: none;
    border: none;
    font-family: var(--font-family);
    font-size: 14px;
    color: #70716a;
    cursor: pointer;
    margin-bottom: 30px;
    transition: color 0.2s ease;
}

.project-detail__back:hover {
    color: #1d1e1c;
}

.project-detail__header {
    margin-bottom: 40px;
}

.project-detail__title-block {
    display: flex;
    align-items: baseline;
    gap: 16px;
    margin-bottom: 16px;
}

.project-detail__number {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 13px;
    color: #70716a;
}

.project-detail__header h1 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 40px;
    line-height: 120%;
    letter-spacing: -0.02em;
    color: #1d1e1c;
    margin: 0;
}

.project-detail__short-desc {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 17px;
    line-height: 135%;
    color: #70716a;
    max-width: 700px;
}

.project-detail__main-img {
    margin-bottom: 40px;
    padding: 20px;
    background-color: #dce5d8;
    border-radius: 8px;
    overflow: hidden;
}

.project-detail__main-img img {
    width: 100%;
    max-height: 500px;
    object-fit: contain;
    display: block;
}

.project-detail__content {
    margin-bottom: 40px;
}

.project-detail__content h3 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #1d1e1c;
    margin-bottom: 16px;
}

.project-detail__content ul {
    list-style: none;
    padding: 0;
}

.project-detail__content li {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 16px;
    line-height: 135%;
    color: #5e5f5a;
    padding-left: 20px;
    position: relative;
    margin-bottom: 12px;
}

.project-detail__content li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: #70716a;
}

.project-detail__instruments {
    margin-bottom: 40px;
}

.project-detail__instruments h3 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #1d1e1c;
    margin-bottom: 16px;
}

.project-detail__instruments-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.project-detail__instrument-tag {
    background-color: rgba(117, 245, 117, 0.15);
    border-radius: 30px;
    padding: 8px 16px;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 13px;
    color: #1d1e1c;
}

.project-detail__gallery {
    margin-bottom: 40px;
}

.project-detail__gallery h3 {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 20px;
    line-height: 135%;
    color: #1d1e1c;
    margin-bottom: 16px;
}

.project-detail__gallery-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.project-detail__gallery-img {
    width: 100%;
    height: 300px;
    object-fit: contain;
    border-radius: 8px;
}

.project-detail__link {
    margin-top: 40px;
}

.project-detail__link-btn {
    display: inline-block;
    background-color: #f34f2c;
    color: #fff;
    text-decoration: none;
    padding: 16px 32px;
    border-radius: 40px;
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 16px;
    transition: background-color 0.2s ease, transform 0.2s ease;
}

.project-detail__link-btn:hover {
    background-color: rgb(22, 148, 22);
    transform: scale(1.02);
}

/* Адаптив */
@media (max-width: 767px) {
    .project-detail {
        padding: 32px 0;
    }

    .project-detail__header h1 {
        font-size: 32px;
    }

    .project-detail__short-desc {
        font-size: 15px;
    }

    .project-detail__main-img img {
        max-height: 400px;
    }

    .project-detail__content h3,
    .project-detail__instruments h3,
    .project-detail__gallery h3 {
        font-size: 18px;
    }

    .project-detail__content li {
        font-size: 14px;
    }

    .project-detail__gallery-grid {
        grid-template-columns: 1fr;
    }

    .project-detail__gallery-img {
        height: 250px;
    }
}

@media (max-width: 480px) {
    .project-detail__header h1 {
        font-size: 24px;
    }

    .project-detail__title-block {
        flex-direction: column;
        gap: 8px;
    }

    .project-detail__short-desc {
        font-size: 14px;
    }

    .project-detail__main-img {
        padding: 16px;
    }

    .project-detail__link-btn {
        width: 100%;
        text-align: center;
        padding: 14px 24px;
        font-size: 14px;
    }
}
</style>