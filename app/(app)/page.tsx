import Link from 'next/link'
import { ArrowRightIcon, FlameIcon, PlayIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { InstallBanner } from '@/components/install-banner'
import { PageHeader } from '@/components/page-header'
import { Rail } from '@/components/rail'
import { StoryCover } from '@/components/story-cover'
import { FeaturedStory, StoryRow, StoryTile } from '@/components/story-cards'
import { CONTINUE_READING, GENRES, getStory } from '@/lib/stories'
import { getStories } from '@/lib/server/stories'

export default async function HomePage() {
  const STORIES = await getStories()
  const featured = STORIES[0]
  const hot = [...STORIES].sort((a, b) => b.votes - a.votes).slice(0, 6)
  const updatedToday = STORIES.filter((s) => s.status === 'ongoing').slice(0, 6)
  const completed = STORIES.filter((s) => s.status === 'completed')
  const rising = [...STORIES].sort((a, b) => b.comments - a.comments).slice(0, 4)

  return (
    <>
      <PageHeader title="Marginalia" brand eyebrow="Wednesday, chapter drop day" />

      <section className="px-4 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-xl leading-tight font-semibold">Pick up where you left</h2>
          <span className="text-[0.8125rem] text-muted-foreground">{CONTINUE_READING.length} open</span>
        </div>
        <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1">
          {CONTINUE_READING.map((entry) => {
            const story = getStory(entry.slug)
            if (!story) return null
            return (
              <Link
                key={entry.slug}
                href={`/read/${story.slug}/${entry.chapter}`}
                className="group flex w-[15.5rem] shrink-0 snap-start items-center gap-3 rounded-xl border border-border bg-card p-3"
              >
                <StoryCover
                  src={story.cover}
                  title={story.title}
                  progress={entry.percent}
                  sizes="56px"
                  priority
                  className="w-14"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-[0.9375rem] leading-tight font-medium">
                    {story.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Chapter {entry.chapter} · {entry.percent}%
                  </p>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${entry.percent}%` }}
                    />
                  </div>
                </div>
                <PlayIcon className="size-4 shrink-0 fill-primary text-primary transition-transform group-hover:translate-x-0.5" />
              </Link>
            )
          })}
        </div>
      </section>

      <div className="px-4 pt-6">
        <FeaturedStory story={featured} />
      </div>

      <Rail title="Everyone is voting for these" subtitle="Top of the charts this week" href="/browse">
        {hot.map((story, i) => (
          <div key={story.slug} className="snap-start">
            <StoryTile story={story} priority={i < 3} />
          </div>
        ))}
      </Rail>

      <Separator />

      <section className="px-4 py-5">
        <div className="flex items-center gap-2">
          <FlameIcon className="size-4 text-accent" />
          <h2 className="font-serif text-xl leading-tight font-semibold">Comment sections on fire</h2>
        </div>
        <ul className="mt-1 divide-y divide-border">
          {rising.map((story, i) => (
            <li key={story.slug}>
              <StoryRow story={story} rank={i + 1} />
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <Rail title="Updated in the last day" subtitle="New chapters, still warm" href="/browse">
        {updatedToday.map((story) => (
          <div key={story.slug} className="snap-start">
            <StoryTile story={story} />
          </div>
        ))}
      </Rail>

      <section className="px-4 py-5">
        <div className="rounded-2xl border border-border bg-secondary/60 p-5">
          <h2 className="font-serif text-xl leading-tight font-semibold text-balance">
            Nothing left hanging
          </h2>
          <p className="mt-1 text-[0.875rem] leading-relaxed text-muted-foreground">
            Completed stories, start to finish. No cliffhanger you have to wait out.
          </p>
          <div className="mt-4 flex gap-3">
            {completed.map((story) => (
              <StoryTile key={story.slug} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-2">
        <h2 className="font-serif text-xl leading-tight font-semibold">Browse by genre</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {GENRES.map((genre) => (
            <Badge
              key={genre}
              variant="outline"
              render={<Link href={`/browse?genre=${encodeURIComponent(genre)}`} />}
              className="h-8 rounded-full px-3 text-[0.8125rem] font-normal"
            >
              {genre}
            </Badge>
          ))}
        </div>
      </section>

      <div className="px-4 py-6">
        <Button
          variant="outline"
          className="h-11 w-full"
          render={<Link href="/browse" />}
          nativeButton={false}
        >
          Explore everything
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>

      <InstallBanner />
    </>
  )
}
