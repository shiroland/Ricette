import React from 'react';
import { ChefHatIcon } from './icons/ChefHatIcon';

type Language = 'en' | 'ar';

interface HeaderProps {
  t: (key: string) => string;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ t, language, setLanguage }) => {

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <ChefHatIcon className="w-8 h-8 text-green-600" />
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
            {t('headerTitle')}
          </h1>
        </div>
        <button 
          onClick={handleLanguageToggle}
          className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors px-3 py-1 rounded-md"
        >
          {t('languageToggle')}
        </button>
      </div>
    </header>
  );
};
