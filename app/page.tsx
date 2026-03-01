import type { Metadata } from 'next'
import Link from 'next/link'
import { caseStudies, articles, siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Hector Hernandez — Data & AI Strategy',
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: 'Hector Hernandez — Data & AI Strategy',
    description: siteConfig.description,
    url: siteConfig.url,
  },
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const featuredWork = caseStudies.slice(0, 2)
  const recentWriting = articles.slice(0, 2)

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="py-24 md:py-36"
        aria-labelledby="hero-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <p className="text-sm font-medium text-blue-600 tracking-widest uppercase mb-8">
            Data &amp; AI Strategy &nbsp;·&nbsp; AI Enablement &nbsp;·&nbsp; Data Products
          </p>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-8"
          >
            I help organizations turn data into decisions and AI into outcomes.
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-10">
            I&apos;m Hector Hernandez — a consultant with deep expertise in data
            strategy, AI product development, and enterprise transformation.
            I bridge the gap between what AI can do and what organizations
            actually need it to do.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/work"
              className={[
                'inline-flex items-center gap-2',
                'bg-slate-900 text-white text-sm font-medium',
                'px-6 py-3 rounded-lg',
                'hover:bg-slate-700 transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
              ].join(' ')}
            >
              View my work
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/writing"
              className={[
                'inline-flex items-center gap-2',
                'border border-slate-300 text-slate-700 text-sm font-medium',
                'px-6 py-3 rounded-lg',
                'hover:border-slate-900 hover:text-slate-900 transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
              ].join(' ')}
            >
              Read my thinking
            </Link>
          </div>
        </div>
      </section>

      {/* ── Featured Work ────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-slate-50"
        aria-labelledby="featured-work-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="flex items-baseline justify-between mb-10">
            <h2
              id="featured-work-heading"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Featured Work
            </h2>
            <Link
              href="/work"
              className={[
                'text-sm text-slate-500 hover:text-slate-900',
                'transition-colors duration-150',
                'rounded focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
              ].join(' ')}
              aria-label="View all case studies"
            >
              View all →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredWork.map((study) => (
              <article
                key={study.slug}
                className={[
                  'bg-white border border-slate-200 rounded-xl p-6',
                  'hover:border-slate-300 hover:shadow-sm transition-all duration-150',
                ].join(' ')}
              >
                <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-3">
                  {study.sector}
                </p>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {study.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {study.impact}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Tags">
                  {study.tags.map((tag) => (
                    <li
                      key={tag}
                      className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recent Writing ───────────────────────────────────────────────── */}
      <section className="py-20" aria-labelledby="recent-writing-heading">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="flex items-baseline justify-between mb-10">
            <h2
              id="recent-writing-heading"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Recent Writing
            </h2>
            <Link
              href="/writing"
              className={[
                'text-sm text-slate-500 hover:text-slate-900',
                'transition-colors duration-150',
                'rounded focus-visible:outline-none focus-visible:ring-2',
                'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
              ].join(' ')}
              aria-label="View all articles"
            >
              View all →
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentWriting.map((article) => (
              <article key={article.slug} className="py-6 first:pt-0">
                <time
                  dateTime={article.date}
                  className="text-xs text-slate-500 tracking-wide"
                >
                  {formatDate(article.date)}
                </time>
                <h3 className="text-lg font-semibold text-slate-900 mt-1 mb-2">
                  <a
                    href={article.url ?? `/writing/${article.slug}`}
                    className={[
                      'hover:text-blue-600 transition-colors duration-150',
                      'focus-visible:outline-none focus-visible:ring-2',
                      'focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded',
                    ].join(' ')}
                    {...(article.url?.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {article.title}
                    {article.url?.startsWith('http') && (
                      <span className="sr-only"> (opens in new tab)</span>
                    )}
                  </a>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section
        className="py-24 bg-slate-900"
        aria-labelledby="cta-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <h2
            id="cta-heading"
            className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight"
          >
            Currently open to Data &amp; AI roles in industry.
          </h2>
          <p className="text-slate-400 leading-relaxed mb-8 max-w-lg mx-auto">
            After years in consulting, I&apos;m making the move into industry.
            If you&apos;re building a data-native team, let&apos;s talk.
          </p>
          <Link
            href="/about"
            className={[
              'inline-flex items-center gap-2',
              'bg-white text-slate-900 text-sm font-medium',
              'px-6 py-3 rounded-lg',
              'hover:bg-slate-100 transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-white focus-visible:ring-offset-2',
              'focus-visible:ring-offset-slate-900',
            ].join(' ')}
          >
            Learn more about me →
          </Link>
        </div>
      </section>
    </>
  )
}
