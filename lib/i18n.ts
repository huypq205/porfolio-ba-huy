import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import viTranslations from '../locales/vi/translation.json';
import enTranslations from '../locales/en/translation.json';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      vi: { translation: viTranslations },
      en: { translation: enTranslations },
    },
    // Always start with 'vi' on both server and client's initial render to avoid hydration mismatch.
    // Saved language from localStorage is applied after mount in LanguageProvider.
    lng: 'vi',
    fallbackLng: 'vi',
    interpolation: { escapeValue: false },
  });

  if (typeof window !== 'undefined') {
    i18n.on('languageChanged', (lng) => {
      try {
        localStorage.setItem('ba_portfolio_lang', lng);
      } catch (err) {
        console.error('Failed to save language to localStorage', err);
      }
    });
  }
}

export default i18n;
