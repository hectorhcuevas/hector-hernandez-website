import type { Metadata } from 'next'
import { siteConfig } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Hector Hernandez — Data & AI strategist making the move from consulting to industry.',
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: 'About | Hector Hernandez',
    description:
      'About Hector Hernandez — Data & AI strategist making the move from consulting to industry.',
    url: `${siteConfig.url}/about`,
  },
}

// ─── Static content ───────────────────────────────────────────────────────────
// Edit these directly, or move them into lib/content.ts if you prefer.

const expertise = [
  'Data Strategy & Governance',
  'AI Product Development',
  'GenAI Implementation',
  'Data Platform Architecture',
  'Analytics & Business Intelligence',
  'Executive Stakeholder Alignment',
  'AI Readiness Assessment',
  'Data Monetization',
]

const experience = [
  {
    period: '2021 — Present',
    role: 'Senior Consultant, Data & AI',
    company: '[Consulting Firm]',
    description:
      'Leading data strategy and AI enablement engagements for Fortune 500 clients across retail, financial services, and consumer goods. Own full engagement lifecycle from discovery through delivery.',
  },
  {
    period: '2019 — 2021',
    role: 'Data Strategy Consultant',
    company: '[Consulting Firm]',
    description:
      'Designed and implemented data governance frameworks, analytics platforms, and data product roadmaps for enterprise clients. Specialized in translating technical constraints into executive-ready strategies.',
  },
  {
    period: '2017 — 2019',
    role: 'Data Analyst',
    company: '[Previous Company]',
    description:
      'Built analytics infrastructure and data pipelines supporting business decision-making across marketing and operations. First data hire; grew the team from 1 to 4 analysts.',
  },
]

// ─── Section layout helper ────────────────────────────────────────────────────

function SectionRow({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section
      className="py-16 border-b border-slate-100 last:border-b-0"
      aria-labelledby={id}
    >
      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <h2
            id={id}
            className="text-xs font-semibold text-slate-500 uppercase tracking-widest pt-1"
          >
            {label}
          </h2>
        </div>
        <div className="md:col-span-2">{children}</div>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function About() {
  return (
    <>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <section
        className="py-20 border-b border-slate-200"
        aria-labelledby="about-page-heading"
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <p className="text-sm font-medium text-blue-600 tracking-widest uppercase mb-4">
            About
          </p>
          <h1
            id="about-page-heading"
            className="text-4xl font-bold tracking-tight text-slate-900 mb-4"
          >
            Hector Hernandez
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            Data &amp; AI strategist making the move from consulting to industry.
          </p>
        </div>
      </section>

      {/* ── Content rows ─────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8">

        {/* Background */}
        <SectionRow id="background-heading" label="Background">
          <div className="space-y-4 text-slate-700 leading-relaxed">
            <p>
              I&apos;ve spent the last several years helping large organizations
              figure out what to actually do with their data — and more recently,
              with AI. That means everything from untangling legacy data
              infrastructure to helping executives understand what&apos;s possible
              and what&apos;s hype.
            </p>
            <p>
              What I&apos;ve learned is that the organizations that succeed with AI
              aren&apos;t the ones with the most sophisticated models — they&apos;re
              the ones with the clearest strategy and the strongest data
              foundations. Most AI initiatives fail at the data layer, not the
              model layer.
            </p>
            <p>
              After years in consulting, I&apos;m ready to go deeper. I want to
              build, not just advise. I&apos;m looking for roles where I can own the
              data and AI strategy end-to-end — and stick around long enough to
              see it work.
            </p>
          </div>
        </SectionRow>

        {/* Expertise */}
        <SectionRow id="expertise-heading" label="Expertise">
          <ul className="flex flex-wrap gap-3" role="list">
            {expertise.map((skill) => (
              <li
                key={skill}
                className="text-sm bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg"
              >
                {skill}
              </li>
            ))}
          </ul>
        </SectionRow>

        {/* Experience */}
        <SectionRow id="experience-heading" label="Experience">
          <ol className="space-y-10" aria-label="Work history">
            {experience.map((role, index) => (
              <li
                key={index}
                className="relative pl-5 border-l-2 border-slate-200"
              >
                <p className="text-xs text-slate-500 mb-1">{role.period}</p>
                <h3 className="text-base font-semibold text-slate-900">
                  {role.role}
                </h3>
                <p className="text-sm text-slate-500 mb-2">{role.company}</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {role.description}
                </p>
              </li>
            ))}
          </ol>
        </SectionRow>

        {/* Contact / Resume */}
        <SectionRow id="contact-heading" label="Get in Touch">
          <div>
            <p className="text-slate-700 leading-relaxed mb-6">
              I&apos;m open to conversations about Data &amp; AI Strategy, Data
              Product, and AI Enablement roles. If you&apos;re building a
              data-native team and need someone who can bridge strategy and
              execution, let&apos;s talk.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/resume.pdf"
                download
                className={[
                  'inline-flex items-center gap-2',
                  'bg-slate-900 text-white text-sm font-medium',
                  'px-6 py-3 rounded-lg',
                  'hover:bg-slate-700 transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2',
                  'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                Download Resume
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className={[
                  'inline-flex items-center gap-2',
                  'border border-slate-300 text-slate-700 text-sm font-medium',
                  'px-6 py-3 rounded-lg',
                  'hover:border-slate-900 hover:text-slate-900 transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2',
                  'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                Send an email
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'inline-flex items-center gap-2',
                  'border border-slate-300 text-slate-700 text-sm font-medium',
                  'px-6 py-3 rounded-lg',
                  'hover:border-slate-900 hover:text-slate-900 transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2',
                  'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </SectionRow>
      </div>
    </>
  )
}
