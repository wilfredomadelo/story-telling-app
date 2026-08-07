import Link from 'next/link'
import { BellIcon, SearchIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'

export function PageHeader({
  title,
  eyebrow,
  brand,
  actions,
}: {
  title: string
  eyebrow?: string
  /** The home tab shows the wordmark instead of a plain page title. */
  brand?: boolean
  actions?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-[rgba(250,248,245,0.9)] shadow-[0_8px_30px_rgba(92,61,46,0.05)] backdrop-blur-lg">
      <div className="flex items-center gap-2 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="min-w-0 flex-1">
          {eyebrow ? (
            <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
          ) : null}
          {brand ? (
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="ribbon-clip h-5 w-3 bg-primary" />
              <span className="font-serif text-2xl leading-none font-semibold tracking-tight">
                {title}
              </span>
            </div>
          ) : (
            <h1 className="truncate font-serif text-2xl leading-tight font-semibold">{title}</h1>
          )}
        </div>
        {actions ?? (
          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <Button
              size="icon-lg"
              variant="ghost"
              render={<Link href="/browse" />}
              nativeButton={false}
              aria-label="Search stories"
            >
              <SearchIcon />
            </Button>
            <Button size="icon-lg" variant="ghost" aria-label="Notifications" className="relative">
              <BellIcon />
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 size-2 rounded-full bg-accent ring-2 ring-background"
              />
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
