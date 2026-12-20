export type Locale = 'en' | 'ar'

/**
 * Text that can be shown in both languages. Arabic is optional so a new
 * project can be added in English first and translated later.
 */
export type LocalizedText = {
  en: string
  ar?: string
}
