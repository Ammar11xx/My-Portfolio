import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const HERO_INTRO =
  "I'm a MERN Stack Developer passionate about building modern, responsive, and practical web applications using JavaScript technologies."

/** Collects browser errors, failed local requests, and unexpected local 4xx/5xx responses. */
function trackProblems(page: Page) {
  const problems: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`))
  page.on('requestfailed', (request) => {
    if (request.url().startsWith('http://127.0.0.1')) {
      problems.push(`requestfailed: ${request.url()}`)
    }
  })
  page.on('response', (response) => {
    const url = response.url()
    if (
      response.status() >= 400 &&
      url.startsWith('http://127.0.0.1') &&
      !url.includes('missing')
    ) {
      problems.push(`http ${response.status()}: ${url}`)
    }
  })
  return problems
}

test.describe('Ammar JR portfolio', () => {
  test('home page renders hero, portrait, sections, and metadata', async ({ page }) => {
    const problems = trackProblems(page)
    await page.goto('/')

    await expect(page).toHaveTitle('Ammar JR — MERN Stack Developer')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toContainText('Ammar')
    await expect(page.locator('.hero-intro')).toHaveText(HERO_INTRO)

    for (const id of ['top', 'about', 'skills', 'projects', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1)
    }

    const portrait = page.locator('.portrait-frame img')
    await expect(portrait).toBeVisible()
    await expect
      .poll(() => portrait.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0)
    await expect(portrait).toHaveAttribute('alt', /Ammar JR/)

    const description = await page.locator('meta[name="description"]').getAttribute('content')
    expect(description?.length).toBeGreaterThan(60)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Ammar JR/)
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
      'href',
      '/favicon.svg',
    )

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent()
    expect(jsonLd).toBeTruthy()
    const structured = JSON.parse(jsonLd ?? '{}') as { '@type': string; name: string }
    expect(structured['@type']).toBe('Person')
    expect(structured.name).toBe('Ammar JR')

    const html = await page.content()
    expect(html).not.toContain('__SITE_URL__')

    // No horizontal overflow on the landing view.
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)

    expect(problems).toEqual([])
  })

  test('only approved, real links and content are present', async ({ page }) => {
    await page.goto('/')

    const links = await page.locator('a[href]').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        href: anchor.getAttribute('href') ?? '',
        target: anchor.getAttribute('target'),
        rel: anchor.getAttribute('rel'),
      })),
    )

    const githubLinks = links.filter((link) => link.href.startsWith('https://github.com/Ammar11xx'))
    expect(githubLinks.length).toBeGreaterThan(0)

    for (const link of links) {
      if (link.href.startsWith('http')) {
        expect(link.rel ?? '').toContain('noopener')
        expect(link.rel ?? '').toContain('noreferrer')
        expect(link.target).toBe('_blank')
      }
      expect(link.href).not.toMatch(/linkedin/i)
      expect(link.href).not.toMatch(/taskflow|fullstackopen/i)
    }

    const mailto = links.filter((link) => link.href === 'mailto:Ajr10xx@gmail.com')
    expect(mailto.length).toBeGreaterThan(0)

    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/taskflow|full stack open/i)
    expect(bodyText).not.toMatch(/\b(junior|beginner)\b/i)
    expect(bodyText).not.toMatch(/\b\d{1,3}\s?%\b/)
  })

  test('hero actions point to the right places', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('link', { name: 'View My Projects' })).toHaveAttribute(
      'href',
      '#projects',
    )
    await expect(
      page.locator('.hero-actions').getByRole('link', { name: 'Contact Me' }),
    ).toHaveAttribute('href', '#contact')
    await expect(
      page.locator('.hero-actions').getByRole('link', { name: /GitHub/ }),
    ).toHaveAttribute('href', 'https://github.com/Ammar11xx')
  })

  test('skip link is the first tab stop and targets main', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.locator('.skip-link')
    await expect(skip).toBeFocused()
    await expect(skip).toHaveAttribute('href', '#main')
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
  })

  test('desktop navigation scrolls to sections and marks the active link', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop navigation only')
    await page.goto('/')

    const nav = page.locator('.nav-links')
    for (const [name, id] of [
      ['About', 'about'],
      ['Skills', 'skills'],
      ['Projects', 'projects'],
      ['Contact', 'contact'],
    ] as const) {
      await nav.getByRole('link', { name, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.15 })
      await expect(
        nav.getByRole('link', { name, exact: true }),
        `active state for ${id}`,
      ).toHaveClass(/is-active/)
    }

    // Home returns to the top of the page.
    await nav.getByRole('link', { name: 'Home', exact: true }).click()
    await expect(page.locator('#top')).toBeInViewport()
  })

  test('theme toggle switches appearance and persists', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    const problems = trackProblems(page)
    await page.goto('/')

    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'dark')
    const darkBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),
    )
    expect(darkBg).toBe('#0a0b0d')

    await page.getByRole('button', { name: 'Switch to light theme' }).click()
    await expect(html).toHaveAttribute('data-theme', 'light')
    const lightBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),
    )
    expect(lightBg).toBe('#f5f2ea')

    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'light')

    await page.getByRole('button', { name: 'Switch to dark theme' }).click()
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'dark')

    expect(problems).toEqual([])
  })

  test('language toggle switches to Arabic RTL and persists', async ({ page }) => {
    await page.goto('/')

    const html = page.locator('html')
    await expect(html).toHaveAttribute('lang', 'en')
    await expect(html).toHaveAttribute('dir', 'ltr')

    await page.locator('.lang-switch__option[lang="ar"]').click()
    await expect(html).toHaveAttribute('lang', 'ar')
    await expect(html).toHaveAttribute('dir', 'rtl')
    await expect(page).toHaveTitle(/عمار JR/)
    await expect(page.locator('.hero-intro')).toContainText('MERN Stack')
    await expect(page.locator('.hero-role')).toContainText('MERN Stack')

    // Directional layout: the navbar should flow right-to-left.
    const headerBox = await page.locator('.site-header .logo').boundingBox()
    const actionsBox = await page.locator('.nav-actions').boundingBox()
    expect(headerBox && actionsBox && headerBox.x > actionsBox.x).toBe(true)

    await page.reload()
    await expect(html).toHaveAttribute('lang', 'ar')
    await expect(html).toHaveAttribute('dir', 'rtl')
    await expect(page.locator('.hero-intro')).toContainText('تطبيقات ويب')

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)

    await page.locator('.lang-switch__option[lang="en"]').click()
    await expect(html).toHaveAttribute('lang', 'en')
    await expect(html).toHaveAttribute('dir', 'ltr')
    await expect(page.locator('.hero-intro')).toHaveText(HERO_INTRO)
  })

  test('skills and empty projects state are honest and complete', async ({ page }) => {
    await page.goto('/')

    const skills = page.locator('#skills')
    for (const skill of [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'TypeScript',
      'Vite',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Authentication',
      'Session Management',
      'MongoDB',
      'Mongoose',
      'SQLite',
      'Git',
      'GitHub',
      'VS Code',
      'WebStorm',
      'pnpm',
      'ESLint',
      'Prettier',
      'Playwright',
      'API Testing',
      'End-to-End Testing',
    ]) {
      await expect(skills.getByText(skill, { exact: true })).toBeVisible()
    }
    await expect(skills.locator('.skill-card')).toHaveCount(4)

    const projects = page.locator('#projects')
    await expect(projects.locator('.project-card')).toHaveCount(0)
    await expect(projects.locator('.projects-empty')).toBeVisible()
    await expect(
      projects.getByRole('heading', { name: 'The gallery is being curated.' }),
    ).toBeVisible()
    await expect(
      projects.locator('.projects-empty').getByRole('link', { name: /Explore GitHub/ }),
    ).toHaveAttribute('href', 'https://github.com/Ammar11xx')
  })

  test('contact form validates input and reports submit status', async ({ page }) => {
    await page.goto('/')
    const form = page.locator('.contact-form')

    await form.getByRole('button', { name: 'Send message' }).click()
    await expect(form.locator('#contact-name-error')).toHaveText('Please enter your name.')
    await expect(form.locator('#contact-email-error')).toHaveText(
      'Please enter your email address.',
    )
    await expect(form.locator('#contact-message-error')).toHaveText('Please write a short message.')
    await expect(form.locator('#contact-name')).toBeFocused()

    await form.locator('#contact-name').fill('Layla')
    await form.locator('#contact-email').fill('not-an-email')
    await form.locator('#contact-email').blur()
    await expect(form.locator('#contact-email-error')).toHaveText('Enter a valid email address.')

    await form.locator('#contact-email').fill('layla@example.com')
    await form.locator('#contact-message').fill('I would like to discuss a MERN project.')
    await form.locator('#contact-message').blur()
    await expect(form.locator('#contact-email-error')).toHaveCount(0)
    await expect(form.locator('#contact-message-error')).toHaveCount(0)

    await form.getByRole('button', { name: 'Send message' }).click()
    await expect(form.locator('.form-status')).toContainText('Opening your email app')
    await expect(form.locator('.form-status')).toContainText('copy the address above', {
      timeout: 4000,
    })

    // Editing the form clears the transient status.
    await form.locator('#contact-name').fill('Layla A.')
    await expect(form.locator('.form-status')).not.toHaveClass(/is-visible/)
  })

  test('email address can be copied with feedback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/')

    await page.getByRole('button', { name: 'Copy email address' }).click()
    await expect(page.locator('.copy-feedback')).toHaveText('Copied')
    const clipboard = await page.evaluate(() => navigator.clipboard.readText())
    expect(clipboard).toBe('Ajr10xx@gmail.com')
  })

  test('unknown routes render the 404 page with a way home', async ({ page }) => {
    const problems: string[] = []
    page.on('pageerror', (error) => problems.push(error.message))
    await page.goto('/this-route-missing')

    await expect(page.locator('h1')).toHaveText('Page not found.')
    await expect(page).toHaveTitle(/Page not found/)
    const home = page.locator('.not-found__content').getByRole('link', { name: /Back to home/ })
    await expect(home).toHaveAttribute('href', '/')
    await home.click()
    await expect(page.locator('.hero-title')).toBeVisible()
    expect(problems).toEqual([])
  })

  test('mobile menu opens, closes with Escape, and navigates', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'Mobile navigation only')
    await page.goto('/')

    const menuButton = page.locator('.menu-btn')
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    await menuButton.click()

    const dialog = page.locator('#mobile-nav')
    await expect(dialog).toBeVisible()
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    await expect(dialog.getByRole('link', { name: 'Home' })).toBeFocused()

    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(menuButton).toBeFocused()

    await menuButton.click()
    await dialog.getByRole('link', { name: /About/ }).click()
    await expect(dialog).toHaveCount(0)
    await expect(page.locator('#about')).toBeInViewport({ ratio: 0.1 })

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })

  test('layout does not overflow horizontally across viewport widths', async ({ page }) => {
    await page.goto('/')

    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1)
    }
  })
})
