import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { siteConfig } from '@/lib/content'

// ─── Font ────────────────────────────────────────────────────────────────────
// next/font eliminates layout shift (CLS) by inlining font metrics at build time.

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

// ─── Viewport ────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

// ─── Root metadata ───────────────────────────────────────────────────────────
// Page-level metadata exports in child routes override these values via the
// { template } pattern.

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Hector Hernandez — Data & AI Strategy',
    template: '%s | Hector Hernandez',
  },
  description: siteConfig.description,
  keywords: [
    'Data Strategy',
    'AI Strategy',
    'Data Products',
    'AI Enablement',
    'Data Consultant',
    'AI Product Manager',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'Hector Hernandez — Data & AI Strategy',
    description: siteConfig.description,
    // app/opengraph-image.tsx generates the OG image automatically.
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Hector Hernandez — Data & AI Strategy',
    description: siteConfig.description,
    creator: siteConfig.twitter,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Canonical URL for the home page
  alternates: {
    canonical: siteConfig.url,
  },
}

// ─── JSON-LD Person schema ────────────────────────────────────────────────────

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: 'Data & AI Strategy Consultant',
  description: siteConfig.description,
  sameAs: [siteConfig.linkedin, `https://twitter.com/${siteConfig.twitter.replace('@', '')}`],
}

// ─── Root layout ─────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="bg-white text-slate-900 antialiased font-sans min-h-screen flex flex-col">
        {/* Skip link: visually hidden until focused via keyboard */}
        <a
          href="#main-content"
          className={[
            'sr-only focus:not-sr-only',
            'focus:fixed focus:top-4 focus:left-4 focus:z-[100]',
            'focus:px-4 focus:py-2 focus:rounded-lg',
            'focus:bg-blue-600 focus:text-white focus:text-sm focus:font-medium',
            'focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2',
            'focus:ring-offset-blue-600',
          ].join(' ')}
        >
          Skip to main content
        </a>

        <Nav />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
