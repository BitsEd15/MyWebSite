import { ref } from 'vue'
import { defineStore } from 'pinia'

export const navigationStorage = defineStore('nav-sections',()=>{
    const sectionsArr = ['Главная','Проекты'];
    const currentSection = ref('Главная');
    const changeSection = (section) => {
        currentSection.value = section;
    }
    return {sectionsArr,currentSection,changeSection}
})