import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translations
import enTranslation from './locales/en/translation.json';
import jaTranslation from './locales/ja/translation.json';
import zhTWTranslation from './locales/zh-TW/translation.json';
import zhCNTranslation from './locales/zh-CN/translation.json';
import koTranslation from './locales/ko/translation.json';
import thTranslation from './locales/th/translation.json';
import viTranslation from './locales/vi/translation.json';
import frTranslation from './locales/fr/translation.json';
import deTranslation from './locales/de/translation.json';
import esTranslation from './locales/es/translation.json';

// Define resources
const resources = {
    en: { translation: enTranslation },
    ja: { translation: jaTranslation },
    'zh-TW': { translation: zhTWTranslation },
    'zh-CN': { translation: zhCNTranslation },
    ko: { translation: koTranslation },
    th: { translation: thTranslation },
    vi: { translation: viTranslation },
    fr: { translation: frTranslation },
    de: { translation: deTranslation },
    es: { translation: esTranslation },
};

// Initialize i18next
i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem('language') || 'zh-TW', // Default language
        fallbackLng: 'zh-TW',
        interpolation: {
            escapeValue: false, // React already escapes values
        },
    });

export default i18n;
