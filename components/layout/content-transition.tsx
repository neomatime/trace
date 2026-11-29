'use client'

import { usePathname } from 'next/navigation'

/**
 * Wraps each dashboard page. Keyed by route so the entrance plays on every
 * navigation: the page's top-level sections settle in one after another
 * (see `.trace-page` in styles/motion.css). Sections marked `.trace-static`
 * (the audit header and tabs) stay put so switching tabs doesn't make them jump.
 * Reduced-motion users get no movement (handled in CSS).
 */
export function ContentTransition({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname()
  return <div key={pathname} className="trace-page">{children}</div>
}
