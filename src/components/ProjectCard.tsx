import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import type { Project } from '../data/projects'
import { ExternalIcon, GithubIcon } from './icons'

export function ProjectCard({ project }: { project: Project }) {
  const { copy, t } = useLanguage()
  const [imageFailed, setImageFailed] = useState(false)
  const title = t(project.title)

  return (
    <article className={`project-card${project.featured ? ' project-card--featured' : ''}`}>
      <div className="project-media">
        {imageFailed || !project.image ? (
          <div className="project-media__fallback" aria-hidden="true">
            <span>JR</span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={t(project.imageAlt)}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
        <span className="project-year">{project.year}</span>
        {project.featured ? <span className="project-flag">{copy.projects.featured}</span> : null}
      </div>

      <div className="project-body">
        <p className="project-category">{t(project.category)}</p>
        <h3>{title}</h3>
        <p className="project-description">{t(project.description)}</p>

        {project.features.length > 0 ? (
          <div className="project-features">
            <h4>{copy.projects.features}</h4>
            <ul>
              {project.features.slice(0, 4).map((feature) => (
                <li key={t(feature)}>{t(feature)}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <ul className="chips project-tech" aria-label={copy.skills.eyebrow}>
          {project.technologies.map((technology) => (
            <li className="chip" key={technology}>
              {technology}
            </li>
          ))}
        </ul>

        {project.liveUrl || project.sourceUrl ? (
          <div className="project-links">
            {project.liveUrl ? (
              <a
                className="project-link"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.projects.viewLive}: ${title} (${copy.a11y.external})`}
              >
                {copy.projects.viewLive}
                <ExternalIcon width={16} height={16} />
              </a>
            ) : null}
            {project.sourceUrl ? (
              <a
                className="project-link"
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${copy.projects.viewSource}: ${title} (${copy.a11y.external})`}
              >
                {copy.projects.viewSource}
                <GithubIcon width={16} height={16} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
