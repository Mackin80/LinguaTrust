// src/hooks/language-provider.tsx
'use client';

import React, { createContext, useState, ReactNode, useContext } from 'react';

type Language = {
  name: string;
  code: string;
  dir: 'ltr' | 'rtl';
};

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  direction: 'ltr' | 'rtl';
  setDirection: (dir: 'ltr' | 'rtl') => void;
};

export const languages: Language[] = [
  { name: 'English', code: 'en', dir: 'ltr' },
  { name: 'Spanish', code: 'es', dir: 'ltr' },
  { name: 'French', code: 'fr', dir: 'ltr' },
  { name: 'German', code: 'de', dir: 'ltr' },
  { name: 'Arabic', code: 'ar', dir: 'rtl' },
  { name: 'Chinese', code: 'zh', dir: 'ltr' },
];

export const LanguageContext = createContext<LanguageContextType>({
  language: languages[0],
  setLanguage: () => {},
  direction: 'ltr',
  setDirection: () => {},
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(languages[0]);
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, direction, setDirection }}>
      {children}
    </LanguageContext.Provider>
  );
};
