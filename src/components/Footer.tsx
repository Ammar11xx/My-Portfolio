import { useLanguage } from '../hooks/useLanguage'
import { navItems } from '../data/navigation'
import { mailtoHref, siteConfig } from '../data/site'
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from './icons'
import { Logo } from './Logo'

export function Footer() {
  const { copy } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo label={`${siteConfig.brand} — ${copy.nav.home}`} />
            <p className="footer-tagline">{copy.footer.tagline}</p>
            <p className="footer-credit">{copy.footer.credit}</p>
            <div className="footer-socials">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.contact.githubLabel} (${copy.a11y.external})`}
              >
                <GithubIcon width={18} height={18} />
              </a>
              <a href={mailtoHref} aria-label={copy.contact.emailLabel}>
                <MailIcon width={18} height={18} />
              </a>
              {siteConfig.linkedin ? (
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${copy.contact.linkedinLabel} (${copy.a11y.external})`}
                >
                  <LinkedinIcon width={18} height={18} />
                </a>
              ) : null}
            </div>
          </div>

          <nav className="footer-nav" aria-label={copy.footer.navLabel}>
            <p className="footer-label">{copy.footer.navLabel}</p>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{copy.nav[item.key]}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <p className="footer-label">{copy.footer.connectLabel}</p>
            <a className="footer-email" href={mailtoHref}>
              {siteConfig.email}
            </a>
            <a
              className="footer-github"
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.github.replace(/^https?:\/\//, '')}
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Ammar JR. {copy.footer.rights}
          </p>
          <p>{copy.footer.builtWith}</p>
          <a className="footer-top-link" href="#top">
            {copy.footer.backToTop}
            <ArrowUpIcon width={15} height={15} />
          </a>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        JR
      </div>
    </footer>
  )
}
