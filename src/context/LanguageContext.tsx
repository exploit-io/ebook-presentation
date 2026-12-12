import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'fa' | 'en';

interface LanguageContextValue {
  lang: Lang;
  isFa: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fa',
  isFa: true,
  setLang: () => {},
  toggleLang: () => {},
});

export const LanguageProvider: React.FC<{
  initialLang?: Lang;
  syncDocumentLang?: boolean;
  children: React.ReactNode;
}> = ({ initialLang = 'fa', syncDocumentLang = true, children }) => {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    if (syncDocumentLang && typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'fa' ? 'fa' : 'en';
    }
  }, [lang, syncDocumentLang]);

  const toggleLang = () => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));

  return (
    <LanguageContext.Provider value={{ lang, isFa: lang === 'fa', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
