import { useLanguage } from '../../hooks/useLanguage'
import { projects } from '../../data/projects'
import { siteConfig } from '../../data/site'
import { ProjectCard } from '../ProjectCard'
import { Reveal } from '../Reveal'
import { SectionHeading } from '../SectionHeading'
import { ArrowUpRightIcon, SparkIcon } from '../icons'

function ProjectsEmpty() {
  const { copy } = useLanguage()

  return (
    <Reveal>
      <div className="projects-empty">
        <div className="projects-empty__copy">
          <p className="empty-kicker">
            <span className="status-dot" aria-hidden="true" />
            {copy.projects.emptyBadge}
          </p>
          <h3>{copy.projects.emptyTitle}</h3>
          <p>{copy.projects.emptyText}</p>
          <a
            className="btn btn--ghost"
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.projects.emptyCta}
            <ArrowUpRightIcon width={17} height={17} />
          </a>
        </div>

        <div className="projects-empty__art" aria-hidden="true">
          <div className="mock-window" dir="ltr">
            <div className="mock-window__bar">
              <span className="mock-dot mock-dot--red" />
              <span className="mock-dot mock-dot--amber" />
              <span className="mock-dot mock-dot--green" />
              <span className="mock-window__title">{copy.projects.emptyWindowTitle}</span>
            </div>
            <div className="mock-window__body">
              <p className="mock-line">
                <span className="tok-lime">const</span> gallery ={' '}
                <span className="tok-paren">[]</span>
              </p>
              <p className="mock-line">
                <span className="tok-comment">// new work lands here</span>
              </p>
              <p className="mock-line">
                <span className="tok-lime">await</span> craft
                <span className="tok-paren">(</span>idea
                <span className="tok-paren">)</span>
              </p>
              <p className="mock-line mock-line--indent">
                <span className="tok-muted">→</span> test
                <span className="tok-paren">(</span>
                <span className="tok-amber">'before ship'</span>
                <span className="tok-paren">)</span>
              </p>
              <p className="mock-line">
                <span className="tok-lime">export default</span> gallery
              </p>
              <span className="mock-caret" />
            </div>
            <div className="mock-window__foot">
              <SparkIcon width={13} height={13} />
              <span>{copy.projects.emptyStatus}</span>
            </div>
          </div>

          <span className="empty-badge">{copy.projects.emptyBadge}</span>
          <span className="empty-ring" />
        </div>
      </div>
    </Reveal>
  )
}

export function Projects() {
  const { copy } = useLanguage()
  const count = projects.length
  const countLabel = count === 1 ? copy.projects.countOne : copy.projects.countMany

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow={copy.projects.eyebrow}
          title={copy.projects.title}
          note={copy.projects.note}
          titleId="projects-title"
        />

        {count > 0 ? (
          <>
            <p className="projects-count">
              <span aria-hidden="true">✦</span> {count} {countLabel}
            </p>
            <div className="project-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        ) : (
          <ProjectsEmpty />
        )}
      </div>
    </section>
  )
}
