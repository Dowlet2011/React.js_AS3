import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from './locales/en.json'
import tm from './locales/tm.json'
import ru from './locales/ru.json'

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            tm: { translation: tm },
            ru: { translation: ru },
        },
        fallbackLng: 'tm',
        interpolation: { escapeValue: false },
    })

export default i18n