import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          welcome: 'Welcome to our website',
          description: 'This is a simple demonstration of i18n',
          currentLanguage: 'Current Language',
          selectLanguage: 'Select Language',
        },
      },
      es: {
        translation: {
          welcome: 'Bienvenido a nuestro sitio web',
          description: 'Esta es una demostración simple de i18n',
          currentLanguage: 'Idioma Actual',
          selectLanguage: 'Seleccionar Idioma',
        },
      },
      fr: {
        translation: {
          welcome: 'Bienvenue sur notre site web',
          description: 'Ceci est une simple démonstration de i18n',
          currentLanguage: 'Langue Actuelle',
          selectLanguage: 'Choisir la Langue',
        },
      },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;