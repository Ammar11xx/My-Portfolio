import { LanguageToggle } from '../components/LanguageToggle'
import { Logo } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { useLanguage } from '../hooks/useLanguage'
import { siteConfig } from '../data/site'
import { ArrowRightIcon } from '../components/icons'

export function NotFound() {
  const { copy } = useLanguage()

  return (
    <main className="not-found" id="top">
      <div className="not-found__glow" aria-hidden="true" />

      <div className="container not-found__top">
        <Logo href="/" label={`${siteConfig.brand} — ${copy.nav.home}`} />
        <div className="not-found__actions">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      <div className="container not-found__content">
        <p className="eyebrow">
          <span className="eyebrow__index">404</span>
          <span className="eyebrow__line" aria-hidden="true" />
          <span>{copy.notFound.eyebrow}</span>
        </p>

        <p className="not-found__code" aria-hidden="true">
          4<span className="not-found__zero">0</span>4
        </p>

        <h1>{copy.notFound.title}</h1>
        <p className="not-found__text">{copy.notFound.text}</p>

        <a className="btn btn--primary" href="/">
          {copy.notFound.cta}
          <ArrowRightIcon className="arrow-icon" width={18} height={18} />
        </a>

        <p className="not-found__note">{copy.notFound.note}</p>
      </div>
    </main>
  )
}
