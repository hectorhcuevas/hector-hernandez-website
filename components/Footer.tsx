import { siteConfig } from '@/lib/content'

const socialLinks = [
  { href: siteConfig.linkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${siteConfig.email}`, label: 'Email', external: false },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 mt-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Hector Hernandez
          </p>

          <nav aria-label="Social links">
            <ul className="flex items-center gap-6" role="list">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={[
                      'text-sm text-slate-500 hover:text-slate-900',
                      'transition-colors duration-150',
                      'rounded focus-visible:outline-none focus-visible:ring-2',
                      'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
                    ].join(' ')}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                    {link.external && (
                      <span className="sr-only"> (opens in new tab)</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
