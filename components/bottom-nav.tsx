'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CompassIcon, HomeIcon, LibraryBigIcon, PenLineIcon, UserRoundIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { href: '/', label: 'Home', icon: HomeIcon },
  { href: '/browse', label: 'Browse', icon: CompassIcon },
  { href: '/library', label: 'Library', icon: LibraryBigIcon },
  { href: '/write', label: 'Write', icon: PenLineIcon },
  { href: '/profile', label: 'You', icon: UserRoundIcon },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-[rgba(255,255,255,0.9)] pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(92,61,46,0.05)] backdrop-blur-lg"
    >
      <ul className="mx-auto flex max-w-2xl items-stretch">
        {TABS.map((tab) => {
          const active =
            tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href)
          const Icon = tab.icon
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex h-14 flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium transition-colors',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {/* The bookmark ribbon marks your place in the app, too. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'ribbon-clip absolute top-0 h-2.5 w-4 transition-all duration-200',
                    active ? 'bg-accent opacity-100' : 'opacity-0',
                  )}
                />
                <Icon className={cn('size-5', active && 'stroke-[2.25]')} />
                {tab.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
