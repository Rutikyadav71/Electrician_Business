import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { business as b } from './src/config/business.ts'

// Generates meta tags, JSON-LD, robots.txt and sitemap.xml from the config.
function seo(): Plugin {
  const title = `Electrician in Pune | ${b.name}`
  const desc = `Local electrician in Pune for home electrical repair and installation. Doorstep service in ${b.areas.join(', ')}. ${b.hours.label}.`
  const url = b.siteUrl
  return {
    name: 'seo',
    transformIndexHtml: () => {
      const meta = (a: Record<string, string>) => ({ tag: 'meta', attrs: a, injectTo: 'head' as const })
      const ld = { '@context': 'https://schema.org', '@type': 'Electrician', name: b.name,
        ...(b.phone && { telephone: `+91${b.phone}` }), ...(url && { url, logo: `${url}/images/logo-color.webp`, image: `${url}/images/logo-color.webp` }), ...(b.googleUrl && { sameAs: [b.googleUrl] }),
        areaServed: b.areas, address: { '@type': 'PostalAddress', addressLocality: b.city, addressRegion: b.region, addressCountry: 'IN' },
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: b.hours.opens, closes: b.hours.closes } }
      return [
        { tag: 'title', children: title, injectTo: 'head' },
        meta({ name: 'description', content: desc }),
        meta({ property: 'og:title', content: title }), meta({ property: 'og:description', content: desc }),
        meta({ property: 'og:type', content: 'website' }), meta({ property: 'og:locale', content: 'en_IN' }),
        ...(url ? [meta({ property: 'og:url', content: `${url}/` }), meta({ property: 'og:image', content: `${url}${b.boardImage}` }), { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' as const }] : []),
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(ld).replace(/</g, '\\u003c'), injectTo: 'head' },
      ]
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}` })
      if (url) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>` })
    },
  }
}
export default defineConfig({ plugins: [react(), tailwindcss(), seo()] })
