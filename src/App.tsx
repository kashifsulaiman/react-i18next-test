import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import './i18n/config';

function App() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">{t('welcome')}</h1>
            <LanguageSwitcher />
          </div>
          <p className="text-lg text-gray-600">{t('description')}</p>
        </div>
      </div>
    </div>
  );
}

export default App;