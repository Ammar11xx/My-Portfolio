import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const siteUrl = (process.env.RENDER_EXTERNAL_URL || process.env.VITE_SITE_URL || '').replace(
  /\/+$/,
  '',
)

/**
 * Injects the public site URL into the static HTML (canonical, Open Graph,
 * structured data) and generates robots.txt / sitemap.xml. Render exposes
 * RENDER_EXTERNAL_URL during the build, so production metadata stays correct
 * without hard-coding a deployment URL.
 */
function siteMetaPlugin(): Plugin {
  return {
    name: 'ammar-jr-site-meta',
    transformIndexHtml(html: string) {
      if (!siteUrl) {
        return html
          .replace(/\s*<link rel="canonical"[^>]*\/>/, '')
          .replace(/\s*<meta property="og:url"[^>]*\/>/, '')
          .replace(/\s*<meta property="og:image"[^>]*\/>/, '')
          .replace(/\s*<meta property="og:image:width"[^>]*\/>/, '')
          .replace(/\s*<meta property="og:image:height"[^>]*\/>/, '')
          .replace(/\s*<meta property="og:image:alt"[^>]*\/>/, '')
          .replace(/\s*<meta name="twitter:image"[^>]*\/>/, '')
          .replace(/\s*"url": "__SITE_URL__",\n?/, '')
          .replaceAll('__SITE_URL__', '')
      }
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', '']
      if (siteUrl) robots.push(`Sitemap: ${siteUrl}/sitemap.xml`, '')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') })

      if (siteUrl) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <url>',
            `    <loc>${siteUrl}/</loc>`,
            '    <changefreq>monthly</changefreq>',
            '    <priority>1.0</priority>',
            '  </url>',
            '</urlset>',
            '',
          ].join('\n'),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteMetaPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    sourcemap: false,
  },
})
