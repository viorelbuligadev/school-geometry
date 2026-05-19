import { createContext, useContext, useState } from 'react';
import type { Lang } from '../i18n';
import { translations } from '../i18n';

type CtxValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: typeof translations.ro;
};

const LanguageContext = createContext<CtxValue>({
  lang: 'ro',
  setLang: () => {},
  tr: translations.ro,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('ro');
  return (
    <LanguageContext.Provider value={{ lang, setLang, tr: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
