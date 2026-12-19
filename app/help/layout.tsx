import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { generatePageMetadata } from '@/lib/seo'

export const metadata: Metadata = generatePageMetadata({
  title: 'Help Centre',
  description: 'Find answers about Open Box servers, community standards, events and getting support.',
  path: '/help',
  ogTag: 'Help Centre',
  ogAccent: 'cyan',
})

export default function HelpLayout({ children }: { children: ReactNode }) {
  return children
}
