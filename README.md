# Ammar JR — Portfolio

Personal portfolio for **Ammar JR**, MERN Stack Developer. Built with React, TypeScript, and Vite; no UI framework, no Bootstrap, no backend required.

**Tagline:** Building Modern Web Applications.

## Highlights

- Distinctive dark / light themes with persisted preference and system fallback
- English / Arabic toggle with full RTL layout and persisted language
- Central configuration for identity, contact links, skills, and projects
- Real projects only — an intentional, designed empty state appears while the gallery is empty
- Accessible: semantic landmarks, skip link, focus management in the mobile menu, labelled controls, reduced-motion support
- SEO: meta description, Open Graph / Twitter cards, canonical URL, `Person` JSON-LD, sitemap and robots generated at build time
- Performance: local variable fonts, a single optimized portrait with `srcset`, no third-party scripts or trackers

## Stack

React 19 · TypeScript · Vite · CSS3 (custom properties, no framework) · pnpm · ESLint · Prettier · Playwright

## Getting started

```bash
pnpm install
pnpm dev        # start the dev server
pnpm build      # type-check and create the production build in dist/
pnpm preview    # serve the production build locally
```

Other scripts:

```bash
pnpm lint          # ESLint
pnpm typecheck     # TypeScript project references
pnpm format        # Prettier write
pnpm format:check  # Prettier check
pnpm test:e2e      # Playwright tests (uses the locally installed Chrome)
```

## Customizing content

Everything you normally need to edit lives in `src/data/`:

| File                       | What it controls                                                   |
| -------------------------- | ------------------------------------------------------------------ |
| `src/data/site.ts`         | Brand, role, tagline, email, GitHub, LinkedIn (hidden while empty) |
| `src/data/skills.ts`       | Skill groups and the scrolling ticker                              |
| `src/data/projects.ts`     | Project list (type + add / edit / delete)                          |
| `src/data/navigation.ts`   | Section order used by the navbar, mobile menu, and footer          |
| `src/i18n/translations.ts` | All interface copy in English and Arabic                           |

### Adding a project

1. Add an image to `public/images/projects/` (WebP recommended, about 1200px wide).
2. Add an entry to the `projects` array in `src/data/projects.ts`:

```ts
{
  id: 'my-project',
  title: { en: 'My Project', ar: 'مشروعي' },
  description: { en: 'What it does and why.', ar: 'ماذا يفعل ولماذا.' },
  image: '/images/projects/my-project.webp',
  imageAlt: { en: 'Dashboard screenshot', ar: 'لقطة من لوحة التحكم' },
  year: '2026',
  category: { en: 'Full Stack', ar: 'Full Stack' },
  technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
  features: [{ en: 'JWT authentication', ar: 'مصادقة JWT' }],
  liveUrl: 'https://example.com',
  sourceUrl: 'https://github.com/Ammar11xx/repo',
  featured: true,
}
```

Leave out `liveUrl` or `sourceUrl` when a link does not exist; the card only renders the links you provide. When the array is empty, the designed empty state is shown.

### Contact form

The contact form validates on the client and opens the visitor's email app with a pre-filled message addressed to `Ajr10xx@gmail.com` using `mailto:`. Nothing is sent to or stored on a server. A copy-email button is provided as a fallback.

## Deployment on Render

The repository includes a Render Blueprint (`render.yaml`) for a **free static site**:

- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Publish directory: `dist`
- SPA rewrite: `/*` → `/index.html` (unknown paths load the app's 404 page)
- Security and caching headers, including a Content-Security-Policy

Render exposes `RENDER_EXTERNAL_URL` during the build. The Vite config injects it into the canonical link, Open Graph tags, JSON-LD, `robots.txt`, and `sitemap.xml`. For other hosts, set `VITE_SITE_URL` (for example, `VITE_SITE_URL=https://example.com pnpm build`).

## Structure

```
public/                 static assets (icons, portrait images, manifest)
src/
  components/           reusable UI (Navbar, Footer, toggles, icons, sections)
  context/              ThemeProvider and LanguageProvider
  data/                 central site, skills, projects, navigation config
  hooks/                small reusable hooks (scroll spy, scroll lock, …)
  i18n/                 English and Arabic copy
  pages/                NotFound
  styles/               design tokens, base, components, sections, responsive
tests/                  Playwright end-to-end tests
```
