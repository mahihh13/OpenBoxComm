import type { Metadata } from 'next'
import SupportClient from './SupportClient'
import { generatePageMetadata } from '@/lib/seo'

export const metadata: Metadata = generatePageMetadata({
  title: 'Support the Community',
  description: 'Support Open Box through Patreon. Your contributions keep the servers running, events happening, and the community growing.',
  path: '/support',
  ogTag: 'Support Us',
  ogAccent: 'violet',
})

export default function SupportPage() {
  return <SupportClient />
}