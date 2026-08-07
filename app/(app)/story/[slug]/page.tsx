import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  BookOpenIcon,
  ChevronLeftIcon,
  CircleDotIcon,
  EyeIcon,
  MessageSquareIcon,
  StarIcon,
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { StoryActions } from '@/components/story-actions'
import { StoryCover } from '@/components/story-cover'
import { StoryTile } from '@/components/story-cards'
import { formatCount, getStory, initials, totalWords } from '@/lib/stories'
import { getStoryBySlug, getStories } from '@/lib/server/stories'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const story = await getStoryBySlug(slug)
  if (!story) return { title: 'Story not found' }
  return { title: story.title, description: story.tagline }
}

const COMMENTS = [
  {
    name: 'ripley_reads',
    when: '12m',
    text: 'the chip scene. THE CHIP SCENE. I am not okay and I will not be taking questions.',
    likes: 412,
  },
  {
    name: 'oleander.j',
    when: '1h',
    text: 'reread this chapter three times looking for the line I thought I imagined. it was there.',
    likes: 188,
  },
  {
    name: 'quietmarch',
    when: '4h',
    text: 'updating on a Wednesday is a personal attack on my ability to function on Thursdays.',
    likes: 96,
  },
]

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = await getStoryBySlug(slug)
  if (!story) notFound()

  const similar = (await getStories()).filter((s) => s.slug !== story.slug).slice(0, 5)

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-background/85 px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 backdrop-blur-lg">
        <Button
          size="icon-lg"
          variant="ghost"
          render={<Link href="/" />}
          nativeButton={false}
          aria-label="Back to home"
        >
          <ChevronLeftIcon />
        </Button>
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{story.title}</p>
      </header>

      {/* A soft bleed of the cover art behind the masthead, so each story owns its page. */}
      <div className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -top-8">
          <Image
            src={story.cover}
            alt=""
            fill
            sizes="100vw"
            className="scale-125 object-cover blur-2xl saturate-150 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>

        <div className="relative px-4 pt-6 pb-4">
          <div className="flex gap-4">
            <StoryCover
              src={story.cover}
              title={story.title}
              priority
              sizes="150px"
              className="w-[9.375rem]"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <Badge variant="secondary" className="w-fit gap-1 text-[0.6875rem]">
                <CircleDotIcon className={story.status === 'ongoing' ? 'text-accent' : undefined} />
                {story.status === 'ongoing' ? 'Ongoing' : 'Completed'}
              </Badge>
              <h1 className="mt-2 font-serif text-[1.75rem] leading-[1.08] font-semibold text-balance">
                {story.title}
              </h1>
              <Link href="/profile" className="mt-2 flex items-center gap-2">
                <Avatar className="size-7">
                  <AvatarFallback className="text-[0.625rem]">
                    {initials(story.author)}
                  </AvatarFallback>
                </Avatar>
                <span className="min-w-0 truncate text-[0.8125rem]">
                  <span className="font-medium">{story.author}</span>
                  <span className="text-muted-foreground"> {story.handle}</span>
                </span>
              </Link>
              <p className="mt-auto pt-3 text-xs text-muted-foreground">
                Updated {story.updated.toLowerCase()}
              </p>
            </div>
          </div>

          <p className="mt-4 font-serif text-lg leading-snug text-pretty">{story.tagline}</p>

          <div className="mt-4 flex flex-col gap-2">
            <Button
              className="h-11 w-full"
              render={<Link href={`/read/${story.slug}/1`} />}
              nativeButton={false}
            >
              <BookOpenIcon data-icon="inline-start" />
              Start reading
            </Button>
            <StoryActions title={story.title} votes={story.votes} />
          </div>
        </div>
      </div>

      <dl className="grid grid-cols-4 divide-x divide-border border-y border-border bg-card">
        {[
          { label: 'Reads', value: formatCount(story.reads), icon: EyeIcon },
          { label: 'Votes', value: formatCount(story.votes), icon: StarIcon },
          { label: 'Comments', value: formatCount(story.comments), icon: MessageSquareIcon },
          { label: 'Parts', value: String(story.chapters.length), icon: BookOpenIcon },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-0.5 py-3">
            <dt className="flex items-center gap-1 text-[0.6875rem] text-muted-foreground">
              <stat.icon className="size-3" />
              {stat.label}
            </dt>
            <dd className="font-serif text-lg leading-none font-semibold tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <section className="px-4 py-5">
        <h2 className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          About
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty">{story.blurb}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {story.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              render={<Link href={`/browse?genre=${encodeURIComponent(story.genre)}`} />}
              className="h-7 rounded-full px-2.5 font-normal"
            >
              #{tag}
            </Badge>
          ))}
          {story.mature ? (
            <Badge variant="destructive" className="h-7 rounded-full px-2.5">
              Mature
            </Badge>
          ) : null}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {formatCount(totalWords(story))} words · {story.genre}
        </p>
      </section>

      <Separator />

      <section className="px-4 py-5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-xl leading-tight font-semibold">Table of contents</h2>
          <span className="text-[0.8125rem] text-muted-foreground">
            {story.chapters.length} parts
          </span>
        </div>
        <ol className="mt-2 divide-y divide-border">
          {story.chapters.map((chapter, i) => (
            <li key={chapter.n}>
              <Link
                href={`/read/${story.slug}/${chapter.n}`}
                className="flex items-center gap-3 py-3.5"
              >
                <span className="w-6 shrink-0 font-serif text-base text-muted-foreground tabular-nums">
                  {chapter.n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.9375rem] font-medium">
                    {chapter.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {chapter.published} · {formatCount(chapter.words)} words ·{' '}
                    {Math.max(1, Math.round(chapter.words / 230))} min
                  </span>
                </span>
                {i === story.chapters.length - 1 && story.status === 'ongoing' ? (
                  <Badge className="shrink-0 bg-accent text-accent-foreground">New</Badge>
                ) : null}
              </Link>
            </li>
          ))}
        </ol>
        {story.status === 'ongoing' ? (
          <p className="mt-3 rounded-lg border border-dashed border-border px-3 py-2.5 text-center text-xs text-muted-foreground">
            {story.author} usually posts on Wednesdays.
          </p>
        ) : null}
      </section>

      <Separator />

      <section className="px-4 py-5">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-xl leading-tight font-semibold">Comments</h2>
          <span className="text-[0.8125rem] text-muted-foreground">
            {formatCount(story.comments)}
          </span>
        </div>
        <ul className="mt-3 flex flex-col gap-4">
          {COMMENTS.map((comment) => (
            <li key={comment.name} className="flex gap-3">
              <Avatar className="size-8 shrink-0">
                <AvatarFallback className="text-[0.625rem]">
                  {comment.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{comment.name}</span> · {comment.when}
                </p>
                <p className="mt-1 text-[0.875rem] leading-relaxed text-pretty">{comment.text}</p>
                <p className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <StarIcon className="size-3" />
                  {comment.likes}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <div className="pb-4">
        <section className="py-5">
          <h2 className="px-4 font-serif text-xl leading-tight font-semibold">
            If you liked this
          </h2>
          <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
            {similar.map((s) => (
              <div key={s.slug} className="snap-start">
                <StoryTile story={s} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
