"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type Language, languages, getTranslation } from "@/lib/translations"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  pendingLanguage: Language | null
  setPendingLanguage: (lang: Language | null) => void
  confirmLanguageChange: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [pendingLanguage, setPendingLanguage] = useState<Language | null>(null)

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("app-language") as Language
    if (savedLanguage && languages.some((l) => l.code === savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("app-language", lang)
  }

  const confirmLanguageChange = () => {
    if (pendingLanguage) {
      setLanguage(pendingLanguage)
      setPendingLanguage(null)
    }
  }

  const t = (key: string): string => {
    return getTranslation(language, key)
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        pendingLanguage,
        setPendingLanguage,
        confirmLanguageChange,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
