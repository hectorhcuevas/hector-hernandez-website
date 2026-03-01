import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-40 text-center">
      <p className="text-sm font-medium text-blue-600 tracking-widest uppercase mb-4">
        404
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
        Page not found
      </h1>
      <p className="text-slate-600 mb-10 leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className={[
          'inline-flex items-center gap-2',
          'bg-slate-900 text-white text-sm font-medium',
          'px-6 py-3 rounded-lg',
          'hover:bg-slate-700 transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-slate-900 focus-visible:ring-offset-2',
        ].join(' ')}
      >
        ← Go home
      </Link>
    </div>
  )
}
