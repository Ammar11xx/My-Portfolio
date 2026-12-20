import type { LocalizedText } from '../types'

export interface Project {
  /** Stable, unique identifier used as the React key. */
  id: string
  title: LocalizedText
  description: LocalizedText
  /** Path under /public, for example: '/images/projects/my-project.webp'. */
  image: string
  imageAlt: LocalizedText
  year: string
  /** Short label such as 'Full Stack' or 'Frontend'. */
  category: LocalizedText
  technologies: string[]
  /** Three to five short, concrete highlights. */
  features: LocalizedText[]
  /** Omit when the project has no public deployment. */
  liveUrl?: string
  /** Omit when the repository is private or not published. */
  sourceUrl?: string
  /** Featured projects span the full grid width on large screens. */
  featured?: boolean
}

/**
 * Add approved, real projects here. Cards, links, images, and translations
 * are rendered from this array — no component changes required.
 *
 * Every field is documented on the Project type above. Keep `image` inside
 * /public/images/projects and compress it to WebP (roughly 1200px wide).
 *
 * Intentionally empty: the site shows a designed empty state instead of
 * inventing projects or screenshots.
 */
export const projects: Project[] = []
