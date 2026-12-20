import type { LocalizedText } from '../types'

/**
 * Central identity and contact configuration.
 * Update this file to change the brand, email, or social links everywhere.
 */
export const siteConfig = {
  brand: 'Ammar JR',
  name: { en: 'Ammar JR', ar: 'عمار JR' } satisfies LocalizedText,
  role: { en: 'MERN Stack Developer', ar: 'مطوّر MERN Stack' } satisfies LocalizedText,
  tagline: {
    en: 'Building Modern Web Applications.',
    ar: 'أبني تطبيقات ويب حديثة.',
  } satisfies LocalizedText,
  email: 'Ajr10xx@gmail.com',
  github: 'https://github.com/Ammar11xx',
  /**
   * Add the full LinkedIn profile URL here when it is available.
   * While empty, the LinkedIn entry is hidden across the site.
   */
  linkedin: '' as string,
} as const

export const mailtoHref = `mailto:${siteConfig.email}`
