import type { ReactNode } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { skillGroups } from '../../data/skills'
import type { SkillGroupId } from '../../data/skills'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { DatabaseIcon, MonitorIcon, ServerIcon, WrenchIcon } from '../icons'

const groupIcons: Record<SkillGroupId, ReactNode> = {
  frontend: <MonitorIcon />,
  backend: <ServerIcon />,
  database: <DatabaseIcon />,
  tools: <WrenchIcon />,
}

export function Skills() {
  const { copy, t } = useLanguage()

  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow={copy.skills.eyebrow}
          title={copy.skills.title}
          note={copy.skills.note}
          titleId="skills-title"
        />

        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 70}>
              <article className={`skill-card skill-card--${group.id}`}>
                <div className="skill-card__top">
                  <span className="skill-card__icon" aria-hidden="true">
                    {groupIcons[group.id]}
                  </span>
                  <span className="skill-card__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3>{t(group.title)}</h3>
                <p className="skill-card__blurb">{t(group.blurb)}</p>
                <ul className="chips" aria-label={t(group.title)}>
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
