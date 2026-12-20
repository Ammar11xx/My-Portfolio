import { useContext } from 'react'
import { LanguageContext } from '../context/language'
import type { LanguageContextValue } from '../context/language'

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return context
}
