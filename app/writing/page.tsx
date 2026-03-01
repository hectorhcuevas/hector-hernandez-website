import type { Metadata } from 'next'
import { articles, siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Thoughts on data strategy, AI products, and the messy reality of enterprise transformation.',
  alternates: { canonical: `${siteConfig.url}/writing` },
  openGraph: {
    title: 'Writing | Hector Hernandez',
    description:
      'Thoughts on data strategy, AI products, and the messy reality of enterprise transformation.',
    url: `${siteConfig.url}/writing`,
  },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Writing() {
  return (
    <>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <section
        className="py-20 border-b border-slate-200"
        aria-labelledby="writing-page-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <p className="text-sm font-medium text-blue-600 tracking-widest uppercase mb-4">
            Thought Leadership
          </p>
          <h1
            id="writing-page-heading"
            className="text-4xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Writing
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            Thinking out loud on data strategy, AI products, and the messy
            reality of enterprise transformation.
          </p>
        </div>
      </section>

      {/* ── Article list ─────────────────────────────────────────────────── */}
      <section className="py-16" aria-label="Articles">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="divide-y divide-slate-100">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="py-10 first:pt-0"
                aria-labelledby={`article-heading-${article.slug}`}
              >
                <time
                  dateTime={article.date}
                  className="text-xs text-slate-500 tracking-wide"
                >
                  {formatDate(article.date)}
                </time>

                <h2
                  id={`article-heading-${article.slug}`}
                  className="text-2xl font-bold text-slate-900 mt-2 mb-3 tracking-tight"
                >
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
                </h2>

                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  {article.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
