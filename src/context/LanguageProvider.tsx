import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { copy as copies } from '../i18n/translations'
import type { Locale, LocalizedText } from '../types'
import { isHomePath } from '../utils/routes'
import { LanguageContext } from './language'
import type { LanguageContextValue } from './language'

const STORAGE_KEY = 'ajr-lang'

function readInitialLocale(): Locale {
  return document.documentElement.lang === 'ar' ? 'ar' : 'en'
}

function updateMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* Storage can be unavailable in private mode. */
    }
  }, [])

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'ar' ? 'en' : 'ar')
  }, [locale, setLocale])

  useEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.dir = locale === 'ar' ? 'rtl' : 'ltr'

    const activeCopy = copies[locale]
    document.title = isHomePath()
      ? activeCopy.meta.title
      : `${activeCopy.notFound.title} — Ammar JR`
    updateMeta('meta[name="description"]', activeCopy.meta.description)
    updateMeta('meta[property="og:title"]', activeCopy.meta.title)
    updateMeta('meta[property="og:description"]', activeCopy.meta.description)
    updateMeta('meta[name="twitter:title"]', activeCopy.meta.title)
    updateMeta('meta[name="twitter:description"]', activeCopy.meta.description)
    updateMeta('meta[property="og:locale"]', locale === 'ar' ? 'ar_AR' : 'en_US')
  }, [locale])

  const t = useCallback(
    (text: LocalizedText) => (locale === 'ar' && text.ar ? text.ar : text.en),
    [locale],
  )

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
      copy: copies[locale],
      setLocale,
      toggleLocale,
      t,
    }),
    [locale, setLocale, toggleLocale, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
