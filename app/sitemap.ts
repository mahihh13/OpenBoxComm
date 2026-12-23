import type { MetadataRoute } from 'next'
import { servers, events, getPublishedBlogs, docs, teamMembers } from '@/lib/community-data'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 3600

export default function sitemap(): MetadataRoute.Sitemap {
  // 1. Canonical static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/join`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/servers`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/events`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/blogs`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${SITE_URL}/doc`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/team`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact-us`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/support`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/help`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/help/faq`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/legal`, changeFrequency: 'yearly', priority: 0.3 },
    // Legal policies
    { url: `${SITE_URL}/legal/community-rules`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/legal/refund-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/dmca-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/acceptable-use-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/event-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/terms-and-conditions`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/legal/cookie-policy`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  // 2. Canonical live community server pages (/servers/[slug])
  const serverRoutes: MetadataRoute.Sitemap = servers
    .filter((s) => s.isLive)
    .map((s) => ({
      url: `${SITE_URL}/servers/${s.slug}`,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

  // 3. Dynamic events pages (/events/[id]) with genuine event date
  const eventRoutes: MetadataRoute.Sitemap = events.map((e) => ({
    url: `${SITE_URL}/events/${e.id}`,
    lastModified: new Date(e.date),
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  // 4. Dynamic published blog posts (/blogs/[slug]) with genuine date
  const blogRoutes: MetadataRoute.Sitemap = getPublishedBlogs().map((b) => ({
    url: `${SITE_URL}/blogs/${b.slug}`,
    lastModified: new Date(b.modifiedDate || b.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  // 5. Dynamic documentation pages (/doc/[slug])
  const docRoutes: MetadataRoute.Sitemap = docs.map((d) => ({
    url: `${SITE_URL}/doc/${d.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  // 6. Dynamic team member pages (/team/[slug])
  const teamRoutes: MetadataRoute.Sitemap = teamMembers.map((t) => ({
    url: `${SITE_URL}/team/${t.slug}`,
    changeFrequency: 'monthly',
    priority: 0.5,
  }))

  return [
    ...staticRoutes,
    ...serverRoutes,
    ...eventRoutes,
    ...blogRoutes,
    ...docRoutes,
    ...teamRoutes,
  ]
}
