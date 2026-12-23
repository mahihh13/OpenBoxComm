import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/seo'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { getPublishedBlogs } from '@/lib/community-data'
import { BlogSearch } from '@/components/BlogSearch'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 3600

export const metadata: Metadata = generatePageMetadata({
  title: 'Community Blog',
  description: 'Community updates, building playbooks, event recaps, and practical notes from Open Box servers.',
  path: '/blogs',
  ogTag: 'Blog',
  ogAccent: 'pink',
})


export default async function BlogsPage({ searchParams }: { searchParams: Promise<{ server?: string }> }) {
  const { server: serverQuery } = await searchParams
  const serverFilter = serverQuery?.toLowerCase()

  const activeBlogs = getPublishedBlogs()

  const filteredBlogs = serverFilter
    ? activeBlogs.filter((blog) => blog.server.toLowerCase() === serverFilter)
    : activeBlogs

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Open Box Blog',
    description: 'Community updates, building playbooks, event recaps, and practical notes from Open Box servers.',
    url: `${SITE_URL}/blogs`,
    publisher: {
      '@type': 'Organization',
      name: 'Open Box',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/OB.png`,
      },
    },
    blogPost: activeBlogs.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${SITE_URL}/blogs/${post.slug}`,
      datePublished: post.date,
      description: post.metaDescription || post.excerpt,
    })),
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Blog' }]} />
      <div className="mb-10 rounded-xl border border-black/10 bg-gradient-to-br from-black/[0.04] to-pink-400/[0.08] p-8 shadow-sm dark:border-white/10 dark:from-white/[0.08] dark:to-pink-400/[0.06]">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-pink-600 dark:text-pink-300">Field notes</p>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground lg:text-5xl">Blogs</h1>
        <p className="max-w-2xl text-lg text-muted-foreground/90">
          Community updates, building playbooks, event recaps, and practical notes from Open Box servers.
        </p>
      </div>

      <BlogSearch initialBlogs={filteredBlogs} />
    </div>
  )
}
