import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/favorit', '/history'],
      },
    ],
    sitemap: 'https://komiku.pro/sitemap.xml',
    host: 'https://komiku.pro',
  }
}
