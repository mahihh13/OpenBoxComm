import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'

const ACCENTS: Record<string, { badgeBg: string; badgeBorder: string; badgeText: string; glow: string }> = {
  pink: {
    badgeBg: 'rgba(236, 72, 153, 0.16)',
    badgeBorder: 'rgba(236, 72, 153, 0.45)',
    badgeText: '#f472b6',
    glow: 'rgba(236, 72, 153, 0.22)',
  },
  lime: {
    badgeBg: 'rgba(132, 204, 22, 0.16)',
    badgeBorder: 'rgba(132, 204, 22, 0.45)',
    badgeText: '#a3e635',
    glow: 'rgba(132, 204, 22, 0.2)',
  },
  emerald: {
    badgeBg: 'rgba(16, 185, 129, 0.16)',
    badgeBorder: 'rgba(16, 185, 129, 0.45)',
    badgeText: '#34d399',
    glow: 'rgba(16, 185, 129, 0.22)',
  },
  rose: {
    badgeBg: 'rgba(244, 63, 94, 0.16)',
    badgeBorder: 'rgba(244, 63, 94, 0.45)',
    badgeText: '#fb7185',
    glow: 'rgba(244, 63, 94, 0.22)',
  },
  violet: {
    badgeBg: 'rgba(139, 92, 246, 0.16)',
    badgeBorder: 'rgba(139, 92, 246, 0.45)',
    badgeText: '#a78bfa',
    glow: 'rgba(139, 92, 246, 0.22)',
  },
  indigo: {
    badgeBg: 'rgba(99, 102, 241, 0.16)',
    badgeBorder: 'rgba(99, 102, 241, 0.45)',
    badgeText: '#818cf8',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
  cyan: {
    badgeBg: 'rgba(34, 211, 238, 0.16)',
    badgeBorder: 'rgba(34, 211, 238, 0.45)',
    badgeText: '#22d3ee',
    glow: 'rgba(34, 211, 238, 0.22)',
  },
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).trimEnd()}…`
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const title = truncate(searchParams.get('title') || 'Open Box Community', 90)
  const subtitle = truncate(
    searchParams.get('subtitle') ||
      'Multi-community platform for developers, programmers, students, gamers, and creators.',
    160
  )
  const tag = truncate(searchParams.get('tag') || '', 36)
  const meta = truncate(searchParams.get('meta') || '', 60)
  const accentKey = searchParams.get('accent') || 'cyan'
  const palette = ACCENTS[accentKey] ?? ACCENTS.cyan

  const titleFontSize = title.length > 55 ? 46 : title.length > 35 ? 54 : 62

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0a0a0a',
          color: '#f5f5f5',
          padding: '56px 64px',
          position: 'relative',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        {/* Subtle radial accent glow */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -80,
            width: 560,
            height: 560,
            borderRadius: '9999px',
            background: `radial-gradient(circle, ${palette.glow} 0%, rgba(10,10,10,0) 70%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -160,
            left: -100,
            width: 460,
            height: 460,
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(34,211,238,0.10) 0%, rgba(10,10,10,0) 70%)',
          }}
        />

        {/* Top row: Brand + Tag pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: '#141414',
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.04em',
              }}
            >
              OB
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: '#ffffff' }}>Open Box</span>
              <span style={{ fontSize: 15, color: '#a3a3a3' }}>openboxcomm.in</span>
            </div>
          </div>

          {tag && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 20px',
                borderRadius: 9999,
                backgroundColor: palette.badgeBg,
                border: `1px solid ${palette.badgeBorder}`,
                color: palette.badgeText,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {tag}
            </div>
          )}
        </div>

        {/* Center: Title & Subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1020 }}>
          <div
            style={{
              fontSize: titleFontSize,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div
              style={{
                fontSize: 24,
                lineHeight: 1.4,
                color: '#a3a3a3',
                maxWidth: 960,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>

        {/* Bottom row: Meta + divider */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 22,
            width: '100%',
            fontSize: 18,
            color: '#a3a3a3',
          }}
        >
          <span>{meta || 'Connect, collaborate, and learn together'}</span>
          <span style={{ color: palette.badgeText, fontWeight: 600 }}>Open Box Community</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      },
    }
  )
}
