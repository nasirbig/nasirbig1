import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';

const resources = {
  en: {
    translation: {
      workouts: 'Workouts',
      history: 'History',
      progress: 'Progress',
      plan: 'Plan',
      settings: 'Settings'
    }
  }
} as const;

export function initializeI18n() {
  if (!i18n.isInitialized) {
    const locales = getLocales();
    const lng = locales[0]?.languageCode || 'en';
    i18n
      .use(initReactI18next)
      .init({
        compatibilityJSON: 'v4',
        resources,
        lng,
        fallbackLng: 'en',
        interpolation: { escapeValue: false }
      });
  }
}

export default i18n;