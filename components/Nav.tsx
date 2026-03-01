import Link from 'next/link'
import NavLink from './NavLink'

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <nav
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-3 sm:gap-0"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={[
              'text-slate-900 font-semibold text-sm tracking-wide',
              'hover:text-blue-600 transition-colors duration-150',
              'rounded focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
            ].join(' ')}
          >
            Hector Hernandez
          </Link>

          <ul className="flex items-center gap-6" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} label={link.label} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
