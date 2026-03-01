import { ImageResponse } from 'next/og'

// Next.js file-based OG convention — auto-wired to root layout metadata.
// Output: /opengraph-image (1200×630)

export const runtime = 'edge'
export const alt = 'Hector Hernandez — Data & AI Strategy'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0F172A', // slate-900
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px 96px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Accent label */}
        <div
          style={{
            color: '#60A5FA', // blue-400 (better contrast on dark bg)
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          Data &amp; AI Strategy · AI Enablement · Data Products
        </div>

        {/* Name */}
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.05,
            marginBottom: 28,
          }}
        >
          Hector Hernandez
        </div>

        {/* Tagline */}
        <div
          style={{
            color: '#94A3B8', // slate-400
            fontSize: 28,
            lineHeight: 1.5,
            maxWidth: 720,
          }}
        >
          Helping organizations turn data into decisions and AI into outcomes.
        </div>

        {/* Domain watermark */}
        <div
          style={{
            position: 'absolute',
            bottom: 56,
            right: 96,
            color: '#334155', // slate-700
            fontSize: 16,
          }}
        >
          hectorhernandez.com
        </div>
      </div>
    ),
    { ...size },
  )
}
