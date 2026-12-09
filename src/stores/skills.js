import { defineStore } from 'pinia'

export const skillsStorage = defineStore('skillsObj', () => {
    const skillsArr = [
        {
            "category": "Технические навыки",
            "skills": [
                "MS Excel",
                "1С: Предприятие",
                "MS PowerPoint",
                "SAP",
                "SQL",
                "Qlik",
                "JavaScript",
                "VueJS",
                "PowerQuery",
                "Google таблицы",
                "Python basic"
            ]
        },
        {
            "category": "Бизнес навыки",
            "skills": [
                "аналитическое мышление",
                "работа с поставщиками",
                "работа с ТМЦ",
                "планирование",
                "управление товарными запасами",
                "английский язык",
                "деловая переписка",
                "построение ассортиментных матриц",
                "маркетинговый анализ",
                "проведение промо акций"
            ]
        }];
    return { skillsArr }
})