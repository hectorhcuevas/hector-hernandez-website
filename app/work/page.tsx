import type { Metadata } from 'next'
import { caseStudies, siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected consulting case studies in data strategy, AI products, and enterprise transformation.',
  alternates: { canonical: `${siteConfig.url}/work` },
  openGraph: {
    title: 'Work | Hector Hernandez',
    description:
      'Selected consulting case studies in data strategy, AI products, and enterprise transformation.',
    url: `${siteConfig.url}/work`,
  },
}

export default function Work() {
  return (
    <>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <section
        className="py-20 border-b border-slate-200"
        aria-labelledby="work-page-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <p className="text-sm font-medium text-blue-600 tracking-widest uppercase mb-4">
            Case Studies
          </p>
          <h1
            id="work-page-heading"
            className="text-4xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Selected Work
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            A selection of consulting engagements across retail, financial
            services, and consumer goods. Client details are anonymized to
            respect confidentiality.
          </p>
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────────────────────── */}
      <section className="py-16" aria-label="Case studies">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <ol className="space-y-10" aria-label="Case study list">
            {caseStudies.map((study, index) => (
              <li key={study.slug}>
                <article
                  aria-labelledby={`study-heading-${study.slug}`}
                  className="border border-slate-200 rounded-xl overflow-hidden"
                >
                  {/* Card header */}
                  <header className="bg-slate-50 px-8 py-6 flex items-start justify-between gap-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-1">
                        {study.sector}
                      </p>
                      <h2
                        id={`study-heading-${study.slug}`}
                        className="text-xl font-bold text-slate-900"
                      >
                        {study.headline}
                      </h2>
                    </div>
                    {/* Decorative number — hidden from assistive tech */}
                    <span
                      className="text-4xl font-bold text-slate-200 select-none leading-none mt-1 flex-shrink-0"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </header>

                  {/* Three-column breakdown */}
                  <div className="px-8 py-8 grid sm:grid-cols-3 gap-8">
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                        Challenge
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {study.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                        Approach
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {study.approach}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                        Impact
                      </h3>
                      <p className="text-sm text-slate-900 leading-relaxed font-medium">
                        {study.impact}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <footer className="px-8 pb-6">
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
                  </footer>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
