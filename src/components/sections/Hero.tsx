import { useLanguage } from '../../hooks/useLanguage'
import { siteConfig } from '../../data/site'
import { marqueeSkills } from '../../data/skills'
import { ArrowRightIcon, GithubIcon, SparkIcon } from '../icons'

export function Hero() {
  const { copy } = useLanguage()

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <span className="hero-ghost" aria-hidden="true">
        JR
      </span>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>{copy.hero.eyebrow}</span>
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title__line">Ammar</span>
            <span className="hero-title__line hero-title__line--last">
              <span className="hero-title__accent">JR</span>
              <span className="hero-title__meta" aria-hidden="true">
                {'// MERN'}
              </span>
            </span>
          </h1>

          <p className="hero-role">
            <span className="hero-role__rule" aria-hidden="true" />
            {copy.hero.role}
          </p>

          <p className="hero-intro">{copy.hero.intro}</p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">
              <span>{copy.hero.ctaProjects}</span>
              <ArrowRightIcon className="arrow-icon" width={18} height={18} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              {copy.hero.ctaContact}
            </a>
            <a
              className="hero-github"
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.hero.github} (${copy.a11y.external})`}
            >
              <GithubIcon width={19} height={19} />
              <span>{copy.hero.github}</span>
            </a>
          </div>

          <div className="hero-meta">
            <span className="hero-meta__label">{copy.hero.stackLabel}</span>
            <ul className="hero-meta__list">
              <li>React</li>
              <li>Node.js</li>
              <li>MongoDB</li>
              <li>TypeScript</li>
            </ul>
          </div>

          <a className="scroll-cue" href="#about">
            <span className="scroll-cue__line" aria-hidden="true" />
            <span>{copy.hero.scroll}</span>
          </a>
        </div>

        <div className="hero-visual">
          <div className="portrait-shell">
            <span className="portrait-outline" aria-hidden="true" />
            <div className="portrait-frame">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/ammar-jr-480.webp 480w, /images/ammar-jr-640.webp 640w"
                  sizes="(max-width: 900px) 78vw, 430px"
                />
                <img
                  src="/images/ammar-jr-640.webp"
                  alt={copy.hero.portraitAlt}
                  width={640}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <span className="portrait-shade" aria-hidden="true" />
              <div className="portrait-caption">
                <span className="portrait-caption__name">{copy.hero.portraitName}</span>
                <span className="portrait-caption__tag">{copy.hero.portraitTag}</span>
              </div>
            </div>

            <div className="float-card float-card--stack" aria-hidden="true">
              <span className="float-card__label">{copy.hero.stackLabel}</span>
              <span className="float-card__value">React · Node · Mongo</span>
            </div>

            <div className="float-card float-card--motto" aria-hidden="true">
              <span className="motto-dot" />
              <span>{copy.hero.badgeMotto}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span className="marquee__item" key={`${skill}-${index}`}>
              <SparkIcon width={13} height={13} />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
