import Link from 'next/link'
import { ChevronRightIcon } from 'lucide-react'

export function Rail({
  title,
  subtitle,
  href,
  children,
}: {
  title: string
  subtitle?: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <section className="py-5">
      <div className="flex items-end justify-between gap-3 px-4">
        <div className="min-w-0">
          <h2 className="font-serif text-xl leading-tight font-semibold">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        {href ? (
          <Link
            href={href}
            className="flex shrink-0 items-center gap-0.5 text-[0.8125rem] font-medium text-primary"
          >
            All
            <ChevronRightIcon className="size-3.5" />
          </Link>
        ) : null}
      </div>
      {/* scroll-px-4 keeps snap points from eating the gutter on the first card. */}
      <div className="no-scrollbar mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
        {children}
      </div>
    </section>
  )
}
