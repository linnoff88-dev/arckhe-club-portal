import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Googlebot', 'Bingbot'],
        allow: '/',
      },
    ],
    host: 'https://linnoff88-dev.github.io/arckhe-club-portal/arckhe-club-portal',
    sitemap: [
      'https://linnoff88-dev.github.io/arckhe-club-portal/sitemap.xml',
      'https://linnoff88-dev.github.io/arckhe-club-portal/courses-sitemap.xml',
    ],
  }
}
