import Link from 'next/link'
import { EyeIcon, ListIcon, MessageSquareIcon, StarIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { StoryCover } from '@/components/story-cover'
import { formatCount, type Story } from '@/lib/stories'
import { cn } from '@/lib/utils'

export function StoryTile({
  story,
  progress,
  className,
  priority,
}: {
  story: Story
  progress?: number
  className?: string
  priority?: boolean
}) {
  return (
    <Link
      href={`/story/${story.slug}`}
      className="group flex w-[7.5rem] flex-col gap-2 rounded-[1.1rem] border border-[#e8dccf] bg-white/80 p-2 shadow-[0_8px_24px_rgba(92,61,46,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(92,61,46,0.1)] focus-visible:outline-none"
    >
      <StoryCover
        src={story.cover}
        title={story.title}
        progress={progress}
        priority={priority}
        sizes="120px"
        className={cn(
          'w-full transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-ring',
          className,
        )}
      />
      <div>
        <p className="line-clamp-2 font-serif text-[0.9375rem] leading-tight font-medium">
          {story.title}
        </p>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <EyeIcon className="size-3" />
          {formatCount(story.reads)}
          <span className="text-border">·</span>
          <StarIcon className="size-3" />
          {formatCount(story.votes)}
        </p>
      </div>
    </Link>
  )
}

export function StoryRow({
  story,
  rank,
  progress,
  action,
}: {
  story: Story
  rank?: number
  progress?: number
  action?: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3 rounded-[1rem] border border-[#efe2d2] bg-white/70 px-3 py-3 shadow-[0_6px_16px_rgba(92,61,46,0.04)]">
      {rank ? (
        <span className="w-5 pt-1 text-right font-serif text-lg leading-none text-muted-foreground tabular-nums">
          {rank}
        </span>
      ) : null}
      <Link href={`/story/${story.slug}`} className="shrink-0">
        <StoryCover
          src={story.cover}
          title={story.title}
          progress={progress}
          sizes="72px"
          className="w-[4.5rem]"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={`/story/${story.slug}`} className="block">
          <h3 className="truncate text-[0.9375rem] font-medium">{story.title}</h3>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            by {story.author} · {story.genre}
          </p>
          <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-snug text-muted-foreground">
            {story.tagline}
          </p>
        </Link>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <EyeIcon className="size-3" />
            {formatCount(story.reads)}
          </span>
          <span className="flex items-center gap-1">
            <StarIcon className="size-3" />
            {formatCount(story.votes)}
          </span>
          <span className="flex items-center gap-1">
            <ListIcon className="size-3" />
            {story.chapters.length}
          </span>
        </div>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  )
}

export function FeaturedStory({ story }: { story: Story }) {
  return (
    <Link
      href={`/story/${story.slug}`}
      className="group relative block overflow-hidden rounded-[1.4rem] border border-[#eadfce] bg-[linear-gradient(135deg,_rgba(255,255,255,0.98),_rgba(245,237,227,0.9))] shadow-[0_18px_40px_rgba(92,61,46,0.08)]"
    >
      <div className="flex gap-4 p-4">
        <StoryCover
          src={story.cover}
          title={story.title}
          priority
          sizes="140px"
          className="w-[8.25rem] transition-transform duration-300 group-hover:-rotate-1"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <Badge variant="secondary" className="w-fit gap-1 text-[0.6875rem]">
            Story of the week
          </Badge>
          <h2 className="mt-2 font-serif text-2xl leading-[1.1] font-semibold text-balance">
            {story.title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">by {story.author}</p>
          <p className="mt-2 line-clamp-3 text-[0.8125rem] leading-snug text-pretty text-muted-foreground">
            {story.tagline}
          </p>
          <div className="mt-auto flex items-center gap-3 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <EyeIcon className="size-3" />
              {formatCount(story.reads)}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquareIcon className="size-3" />
              {formatCount(story.comments)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
