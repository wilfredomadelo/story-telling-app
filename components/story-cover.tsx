import Image from 'next/image'
import { cn } from '@/lib/utils'

type Props = {
  src: string
  title: string
  className?: string
  sizes?: string
  priority?: boolean
  /** 0–100. Draws a bookmark ribbon down the cover at your place in the story. */
  progress?: number
}

export function StoryCover({ src, title, className, sizes = '33vw', priority, progress }: Props) {
  return (
    <div
      className={cn(
        'relative aspect-2/3 shrink-0 overflow-hidden rounded-lg bg-secondary shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_20px_-12px_rgba(0,0,0,0.35)]',
        className,
      )}
    >
      <Image
        src={src}
        alt={`Cover of ${title}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {/* A spine shadow, so covers read as objects rather than tiles. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 to-transparent"
      />
      {typeof progress === 'number' && (
        <span
          aria-hidden="true"
          className="ribbon-clip absolute top-0 right-2 w-2.5 bg-accent shadow-sm"
          style={{ height: `${Math.max(14, Math.min(88, progress))}%` }}
        />
      )}
    </div>
  )
}
