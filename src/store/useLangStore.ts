import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import i18n from "i18next";

type Lang = 'en' | 'tm' | 'ru'

interface LangStore {
    lang: Lang
    setLang: (lang: Lang) => void
}

export const useLangStore = create<LangStore>()(
    persist(
        (set) => ({
            lang: 'tm',
            setLang: (lang) => {
                i18n.changeLanguage(lang)
                set({ lang })
            },
        }),
        { name: 'lang-storage' }
    )
)