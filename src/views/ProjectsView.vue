<script setup>
import { projectsStorage } from '@/stores/projects';
const projectsArray = projectsStorage()
</script>

<template>
    <div class="g-container">
        <div class="projects">
            <div class="projects__header">
                <h2 class="projects__header-title">Портфолио</h2>
                <p class="projects__header-description">Рабочие проекты / Мини-проекты / Учебные проекты.</p>
            </div>
            <div class="projects__grid-container">
                <router-link v-for="project in projectsArray.projectsArr" :key="project.id"
                    :to="`/projects/${project.id}`" class="projects__grid-card">
                    <div class="projects__grid-card-img-container">
                        <img class="projects__grid-card-img" :src="project.card_img" :alt="project.title">
                    </div>
                    <div class="projects__grid-card-desc">
                        <div class="projects__grid-card-desc-dop">
                            <p>{{ project.title }}</p>
                            <span>0{{ project.id }}</span>
                        </div>
                        <span class="projects__grid-card-desc-short">{{ project.short_desc }}</span>
                    </div>
                </router-link>
            </div>
        </div>
    </div>
</template>

<style>
.projects {
    display: flex;
    flex-direction: column;
}

.projects__header {
    padding: 54px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.projects__header-title {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 94px;
    line-height: 105%;
    letter-spacing: -0.05em;
    color: #1d1e1c;
}

.projects__header-description {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 17px;
    line-height: 135%;
    color: #70716a;
    max-width: 300px;
    text-align: right;
}

.projects__grid-container {
    padding-bottom: 54px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
}

.projects__grid-card {
    display: flex;
    flex-direction: column;
    gap: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: none;
    color: inherit;
    background-color: #eeeee7;
    padding: 10px;
    border-radius: 8px;
}

.projects__grid-card:hover {
    transform: translateY(-4px);
}

.projects__grid-card-img-container {
    padding: 20px;
    background-color: #dce5d8;
    border-radius: 8px;
    overflow: hidden;
}

.projects__grid-card-img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    display: block;
}

.projects__grid-card-desc {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.projects__grid-card-desc-dop {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.projects__grid-card-desc-dop p {
    font-family: var(--font-family);
    font-weight: 500;
    font-size: 22px;
    line-height: 125%;
    color: #1d1e1c;
    margin: 0;
}

.projects__grid-card-desc-dop span {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 12px;
    line-height: 125%;
    color: #70716a;
}

.projects__grid-card-desc-short {
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 13px;
    line-height: 125%;
    color: #70716a;
}

/* Планшет */
@media (max-width: 1023px) {
    .projects__header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        padding: 40px 0;
    }

    .projects__header-title {
        font-size: 64px;
    }

    .projects__header-description {
        max-width: 100%;
        text-align: left;
    }

    .projects__grid-container {
        grid-template-columns: 1fr;
        gap: 24px;
        padding-bottom: 40px;
    }

    .projects__grid-card-img {
        height: 240px;
    }

    .projects__grid-card-desc-dop p {
        font-size: 20px;
    }
}

/* Смартфон */
@media (max-width: 480px) {
    .projects__header {
        padding: 32px 0;
    }

    .projects__header-title {
        font-size: 48px;
    }

    .projects__header-description {
        font-size: 15px;
    }

    .projects__grid-container {
        padding-bottom: 32px;
        gap: 20px;
    }

    .projects__grid-card-img-container {
        padding: 16px;
    }

    .projects__grid-card-img {
        height: 200px;
    }

    .projects__grid-card-desc-dop p {
        font-size: 18px;
    }

    .projects__grid-card-desc-short {
        font-size: 12px;
    }
}
</style>