'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavLinkProps {
  href: string
  label: string
}

export default function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={[
        'text-sm transition-colors duration-150',
        'rounded focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-blue-600 focus-visible:ring-offset-2',
        isActive
          ? 'text-slate-900 font-medium'
          : 'text-slate-500 hover:text-slate-900',
      ].join(' ')}
    >
      {label}
    </Link>
  )
}
