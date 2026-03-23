import { createContext, useContext, useState } from 'react'
import translations from '../i18n/translations'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('tv-lang')
    if (saved && translations[saved]) return saved
    const browser = navigator.language?.slice(0, 2)
    if (browser === 'fr') return 'fr'
    if (browser === 'nl') return 'nl'
    return 'en'
  })

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key

  const switchLang = (l) => {
    setLang(l)
    localStorage.setItem('tv-lang', l)
  }

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
