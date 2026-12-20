import { createContext } from 'react'
import type { copy as copies } from '../i18n/translations'
import type { Locale, LocalizedText } from '../types'

export type Copy = (typeof copies)['en']

export interface LanguageContextValue {
  locale: Locale
  dir: 'ltr' | 'rtl'
  copy: Copy
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  /** Resolves localized data (projects, skills, site config). */
  t: (text: LocalizedText) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
