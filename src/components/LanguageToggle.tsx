import { useLanguage } from '../hooks/useLanguage'

/** EN / AR segmented switch. Both options are always visible and labelled. */
export function LanguageToggle() {
  const { locale, setLocale, copy } = useLanguage()

  return (
    <div className="lang-switch" role="group" aria-label={copy.a11y.language}>
      <button
        type="button"
        className={`lang-switch__option${locale === 'en' ? ' is-active' : ''}`}
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        lang="en"
        title={copy.a11y.switchToEnglish}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-switch__option${locale === 'ar' ? ' is-active' : ''}`}
        onClick={() => setLocale('ar')}
        aria-pressed={locale === 'ar'}
        lang="ar"
        title={copy.a11y.switchToArabic}
      >
        ع
      </button>
    </div>
  )
}
