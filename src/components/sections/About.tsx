import { useLanguage } from '../../hooks/useLanguage'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'

export function About() {
  const { copy } = useLanguage()

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow={copy.about.eyebrow}
          title={copy.about.title}
          titleId="about-title"
        />

        <div className="about-grid">
          <Reveal className="about-aside">
            <p className="about-lead">{copy.about.lead}</p>
            <div className="about-focus">
              <span className="about-focus__label">{copy.about.focusLabel}</span>
              <ul>
                {copy.about.focusItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="about-body">
            <Reveal>
              <div className="about-paragraphs">
                {copy.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="principles">
              {copy.about.principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 70}>
                  <article className="principle">
                    <span className="principle__index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <h3>{principle.title}</h3>
                      <p>{principle.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
