/**
 * SEO Utilities for consistent metadata across pages
 * Helps maintain SEO best practices and consistency
 */

import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

/**
 * Standard metadata defaults
 */
export const defaultMetadata = {
  title: 'Open Box | Multi-Community Platform for Developers, Gamers & Students',
  description:
    'Open Box is a free multi-community platform bringing together developers, programmers, students, gamers, and creators to connect, collaborate, and learn.',
  keywords: ['Open Box', 'Open Box Community', 'Discord community', 'developer community', 'gaming community', 'student community'],
  baseUrl: SITE_URL,
}

/**
 * Generate SEO metadata for a page
 * @param config - Page-specific metadata configuration
 * @returns Metadata object ready for Next.js
 */
export function buildOgImageUrl(params: {
  title: string
  subtitle?: string
  tag?: string
  meta?: string
  accent?: 'cyan' | 'pink' | 'lime' | 'emerald' | 'rose' | 'violet' | 'indigo'
}): string {
  const search = new URLSearchParams()
  search.set('title', params.title)
  if (params.subtitle) search.set('subtitle', params.subtitle)
  if (params.tag) search.set('tag', params.tag)
  if (params.meta) search.set('meta', params.meta)
  if (params.accent) search.set('accent', params.accent)
  return `${SITE_URL}/og?${search.toString()}`
}

export function generatePageMetadata(config: {
  title: string
  description: string
  keywords?: string[]
  path: string
  imageUrl?: string
  imageAlt?: string
  type?: 'website' | 'article' | 'profile'
  imageWidth?: number
  imageHeight?: number
  noIndex?: boolean
  publishedTime?: string
  authors?: string[]
  ogTag?: string
  ogMeta?: string
  ogAccent?: 'cyan' | 'pink' | 'lime' | 'emerald' | 'rose' | 'violet' | 'indigo'
}): Metadata {
  const {
    title,
    description,
    keywords,
    path,
    imageUrl,
    imageAlt = `${title} | Open Box`,
    type = 'website',
    imageWidth = 1200,
    imageHeight = 630,
    noIndex = false,
    publishedTime,
    authors,
    ogTag,
    ogMeta,
    ogAccent = 'cyan',
  } = config

  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = `${SITE_URL}${normalizedPath}`
  const absoluteImageUrl = imageUrl
    ? imageUrl.startsWith('http')
      ? imageUrl
      : `${SITE_URL}${imageUrl}`
    : buildOgImageUrl({
        title,
        subtitle: description,
        tag: ogTag,
        meta: ogMeta,
        accent: ogAccent,
      })

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: canonicalUrl },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true },
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      siteName: 'Open Box',
      locale: 'en',
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors ? { authors } : {}),
      images: [
        {
          url: absoluteImageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImageUrl],
      creator: '@Openboxcomm',
      site: '@Openboxcomm',
    },
  }
}

/**
 * Breadcrumb list helper for structured data
 */
export interface BreadcrumbItem {
  name: string
  path?: string
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const isLast = index === items.length - 1
      const entry: {
        '@type': 'ListItem'
        position: number
        name: string
        item?: string
      } = {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
      }
      if (!isLast && item.path) {
        const normalized = item.path === '/' ? '/' : item.path.startsWith('/') ? item.path : `/${item.path}`
        entry.item = `${SITE_URL}${normalized}`
      }
      return entry
    }),
  }
}

/**
 * Article schema helper for blog posts
 */
export interface ArticleConfig {
  title: string
  description: string
  author: string
  publishDate: string
  modifiedDate?: string
  image?: string
  slug: string
}

export function generateArticleSchema(config: ArticleConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: config.title,
    description: config.description,
    image: config.image || '/images/og-default.png',
    author: {
      '@type': 'Person',
      name: config.author,
    },
    datePublished: config.publishDate,
    dateModified: config.modifiedDate || config.publishDate,
    publisher: {
      '@type': 'Organization',
      name: 'Open Box',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/OB.png`,
      },
    },
    url: `${SITE_URL}/blogs/${config.slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blogs/${config.slug}`,
    },
  }
}

/**
 * Event schema helper for event pages
 */
export interface EventConfig {
  name: string
  description: string
  startDate: string
  endDate?: string
  location?: string
  image?: string
  url: string
  organizer?: string
}

export function generateEventSchema(config: EventConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: config.name,
    description: config.description,
    image: config.image || '/images/og-default.png',
    startDate: config.startDate,
    endDate: config.endDate || config.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: config.location || 'Online',
    url: `${SITE_URL}${config.url}`,
    organizer: {
      '@type': 'Organization',
      name: config.organizer || 'Open Box',
      url: SITE_URL,
    },
  }
}

/**
 * FAQ schema helper for FAQ pages
 */
export interface FAQItem {
  question: string
  answer: string
}

export function generateFAQSchema(items: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * Social media profile links for Organization schema
 */
export const socialProfiles = {
  discord: 'https://discord.gg/7ZWckKU89J',
  youtube: 'https://www.youtube.com/@obcommunities-yt',
  instagram: 'https://www.instagram.com/openboxcomm/',
  x: 'https://x.com/Openboxcomm',
  github: 'https://github.com/Mahi130306/OpenBoxComm',
  linkedin: 'https://www.linkedin.com/in/mahi-hh-59001831b/',
  patreon: 'https://patreon.com/OpenBoxComm',
}

/**
 * Common keywords by category for easy reference
 */
export const keywordGroups = {
  general: ['Open Box', 'Discord community', 'community server'],
  gaming: ['gaming', 'gamers', 'gaming community', 'multiplayer'],
  development: ['development', 'developers', 'coding', 'programming', 'tech'],
  learning: ['learning', 'education', 'study', 'tutorials'],
  networking: ['networking', 'careers', 'jobs', 'connections', 'professionals'],
}

/**
 * Image size recommendations
 */
export const imageSizeRecommendations = {
  ogImage: { width: 1200, height: 630, alt: 'Open Graph preview' },
  twitterCard: { width: 1200, height: 675, alt: 'Twitter card image' },
  favicon: { width: 32, height: 32, alt: 'Favicon' },
  heroImage: { width: 1920, height: 1080, alt: 'Hero image' },
  cardImage: { width: 400, height: 300, alt: 'Card image' },
  thumbnail: { width: 200, height: 200, alt: 'Thumbnail' },
}
