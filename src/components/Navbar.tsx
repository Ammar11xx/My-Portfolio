import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { mailtoHref, siteConfig } from '../data/site'
import { navItems, spySections } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'
import { useScrolled } from '../hooks/useScrolled'
import { LanguageToggle } from './LanguageToggle'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import { CloseIcon, GithubIcon, LinkedinIcon, MailIcon, MenuIcon } from './icons'

export function Navbar() {
  const { copy } = useLanguage()
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(16)
  const active = useActiveSection(spySections)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useLockBodyScroll(open)

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
        return
      }

      // Keep keyboard focus within the menu dialog.
      if (event.key === 'Tab') {
        const menu = menuRef.current
        if (!menu) return
        const focusable = [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const current = document.activeElement
        if (event.shiftKey && (current === first || !menu.contains(current))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && current === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const desktop = window.matchMedia('(min-width: 961px)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu()
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    const frame = window.requestAnimationFrame(() => firstLinkRef.current?.focus())

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
      window.cancelAnimationFrame(frame)
    }
  }, [closeMenu, open])

  const isActive = (id: (typeof navItems)[number]['id']) =>
    id === 'top' ? active === '' : active === id

  return (
    <>
      <header className={`site-header${scrolled || open ? ' is-solid' : ''}`}>
        <div className="container nav-inner">
          <Logo label={`${siteConfig.brand} — ${copy.nav.home}`} />

          <nav className="nav-links" aria-label={copy.a11y.primaryNav}>
            <ul>
              {navItems.map((item) => {
                const current = isActive(item.id)
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${current ? ' is-active' : ''}`}
                      aria-current={current ? 'location' : undefined}
                    >
                      {copy.nav[item.key]}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <LanguageToggle />
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? copy.a11y.closeMenu : copy.a11y.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          ref={menuRef}
          id="mobile-nav"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={copy.a11y.mobileNav}
        >
          <nav className="mobile-menu__nav" aria-label={copy.a11y.mobileNav}>
            {navItems.map((item, index) => (
              <a
                key={item.id}
                ref={index === 0 ? firstLinkRef : undefined}
                href={`#${item.id}`}
                className={`mobile-link${isActive(item.id) ? ' is-active' : ''}`}
                onClick={() => closeMenu()}
              >
                <span className="mobile-link__index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>{copy.nav[item.key]}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <a className="mobile-menu__contact" href={mailtoHref}>
              <MailIcon width={18} height={18} />
              <span>{siteConfig.email}</span>
            </a>
            <div className="mobile-menu__socials">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.hero.github} (${copy.a11y.external})`}
              >
                <GithubIcon width={20} height={20} />
              </a>
              {siteConfig.linkedin ? (
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${copy.contact.linkedinLabel} (${copy.a11y.external})`}
                >
                  <LinkedinIcon width={20} height={20} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
