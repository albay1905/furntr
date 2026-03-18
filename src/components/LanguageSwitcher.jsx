import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
    const { i18n, t } = useTranslation();

    const toggleLanguage = () => {
        const newLang = i18n.language === 'tr' ? 'en' : 'tr';
        i18n.changeLanguage(newLang);
        localStorage.setItem('i18nextLng', newLang);
    };

    const currentLang = i18n.language === 'tr' ? 'TR' : 'ENG';

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full border border-gray-200 hover:border-primary hover:bg-gray-50 transition-all text-xs font-bold text-gray-700"
            aria-label={`Dili değiştir: ${currentLang === 'TR' ? 'English' : 'Türkçe'}`}
        >
            <Globe size={14} className="text-gray-500" />
            <span>{currentLang}</span>
        </button>
    );
};

export default LanguageSwitcher;
