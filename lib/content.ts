// ─── Site-wide config ────────────────────────────────────────────────────────
// Update these values with your real URLs and contact info.

export const siteConfig = {
  name: 'Hector Hernandez',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hectorhernandez.com',
  description:
    'Data & AI strategist helping organizations build the data foundations that make AI actually work.',
  email: 'hello@hectorhernandez.com',
  linkedin: 'https://linkedin.com/in/hectorhernandez',
  twitter: '@hectorhernandez', // used for Twitter card metadata
}

// ─── Work / Case studies ─────────────────────────────────────────────────────

export type CaseStudy = {
  slug: string
  sector: string
  headline: string
  challenge: string
  approach: string
  impact: string
  tags: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'enterprise-data-platform',
    sector: 'Retail',
    headline: 'Enterprise Data Platform Modernization',
    challenge:
      'A Fortune 500 retailer operated with data siloed across 40+ systems. Decision-makers waited up to three weeks for basic cross-functional insights, stalling merchandising and supply-chain decisions.',
    approach:
      'Led a cross-functional team to design and implement a unified data platform — establishing governance frameworks, migrating legacy pipelines, and enabling self-serve analytics for non-technical stakeholders.',
    impact:
      "Reduced average time-to-insight from 3 weeks to 2 days. The platform now serves 500+ internal users across merchandising, supply chain, and finance — and became the blueprint for the client's enterprise data strategy.",
    tags: ['Data Platform', 'Data Governance', 'Self-Serve Analytics'],
  },
  {
    slug: 'ai-readiness-assessment',
    sector: 'Financial Services',
    headline: 'Enterprise AI Readiness & Roadmap',
    challenge:
      'A global financial institution wanted to invest heavily in AI but lacked clarity on where to start, what data assets they actually held, and what was realistically achievable in 12–18 months.',
    approach:
      'Conducted a structured AI readiness assessment across 12 business units — evaluating data quality, infrastructure maturity, talent gaps, and strategic alignment with C-suite priorities.',
    impact:
      "Identified $2M+ in near-term efficiency gains. Delivered a prioritized 18-month AI roadmap that was adopted as the firm's official enterprise AI strategy and presented to the board.",
    tags: ['AI Strategy', 'Readiness Assessment', 'Executive Alignment'],
  },
  {
    slug: 'ai-analytics-product',
    sector: 'Consumer Goods',
    headline: 'AI-Powered Customer Analytics Product',
    challenge:
      'A consumer goods company had rich first-party customer data but analysts spent 80% of their time on data preparation — leaving little capacity for the strategic analysis the business actually needed.',
    approach:
      'Designed and launched an AI-powered customer segmentation product: embedded ML models in a self-serve interface, built governance guardrails directly into the product, and ran an analyst enablement program at launch.',
    impact:
      "Adopted by 200+ analysts in Q1. Analysts cut data-prep time by 70%, freeing capacity for higher-value strategic work. The product is now a core tool in the company's commercial planning process.",
    tags: ['AI Products', 'Machine Learning', 'Product Design'],
  },
]

// ─── Writing / Articles ──────────────────────────────────────────────────────

export type Article = {
  slug: string
  title: string
  date: string // ISO 8601: YYYY-MM-DD
  excerpt: string
  url?: string // external link; omit for internal /writing/[slug]
}

export const articles: Article[] = [
  {
    slug: 'why-ai-strategies-fail',
    title: 'Why Most AI Strategies Fail Before They Start',
    date: '2025-11-12',
    excerpt:
      "The gap between AI ambition and AI outcomes isn't a technology problem — it's a data foundation problem. Here's what organizations consistently get wrong, and what to do instead.",
    url: '#', // replace with your published URL
  },
  {
    slug: 'data-product-mindset',
    title: 'The Data Product Mindset',
    date: '2025-09-03',
    excerpt:
      'What consulting taught me about building data products that last: start with the decision you want to enable, not the dashboard you want to ship.',
    url: '#',
  },
  {
    slug: 'making-case-for-ai',
    title: 'Making the Case for AI Investment to Non-Technical Executives',
    date: '2025-07-18',
    excerpt:
      'A practical framework for translating AI potential into business language — one that resonates with C-suite stakeholders who care about outcomes, not algorithms.',
    url: '#',
  },
]
