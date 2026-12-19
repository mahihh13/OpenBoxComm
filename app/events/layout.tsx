import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { generatePageMetadata } from '@/lib/seo'

export const metadata: Metadata = generatePageMetadata({
  title: 'Community Events',
  description: 'Discover online and in-person events hosted by Open Box for developers, gamers and students.',
  path: '/events',
  ogTag: 'Events',
  ogAccent: 'cyan',
})

export default function EventsLayout({ children }: { children: ReactNode }) {
  return children
}
