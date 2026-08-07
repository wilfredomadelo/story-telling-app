import type { Metadata } from 'next'
import Link from 'next/link'
import { BookmarkIcon, ChevronRightIcon, ClockIcon, PlusIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageHeader } from '@/components/page-header'
import { StoryCover } from '@/components/story-cover'
import { StoryRow } from '@/components/story-cards'
import { CONTINUE_READING, READING_LISTS, STORIES, formatCount, getStory } from '@/lib/stories'
import { getCurrentSession } from '@/lib/session'
import { getLibraryStories } from '@/lib/server/stories'

export const metadata: Metadata = {
  title: 'Library',
  description: 'Your shelf: stories in progress, reading lists, and everything you have finished.',
}

export default async function LibraryPage() {
  const session = await getCurrentSession()
  const libraryStories = session?.user?.id ? await getLibraryStories(session.user.id) : []
  const finished = STORIES.filter((s) => s.status === 'completed')
  const archived = STORIES.slice(4, 7)

  return (
    <>
      <PageHeader title="Library" eyebrow={`${CONTINUE_READING.length} in progress`} />

      <Tabs defaultValue="reading" className="px-4 pt-4">
        <TabsList className="w-full">
          <TabsTrigger value="reading" className="flex-1">
            Reading
          </TabsTrigger>
          <TabsTrigger value="lists" className="flex-1">
            Lists
          </TabsTrigger>
          <TabsTrigger value="finished" className="flex-1">
            Finished
          </TabsTrigger>
        </TabsList>

        <TabsContent value="reading" className="pt-4">
          <div className="grid grid-cols-3 gap-x-3 gap-y-5">
            {CONTINUE_READING.map((entry) => {
              const story = getStory(entry.slug)
              if (!story) return null
              return (
                <Link key={entry.slug} href={`/read/${story.slug}/${entry.chapter}`} className="group">
                  <StoryCover
                    src={story.cover}
                    title={story.title}
                    progress={entry.percent}
                    sizes="33vw"
                    className="transition-transform group-hover:-translate-y-1"
                  />
                  <p className="mt-2 line-clamp-2 font-serif text-[0.875rem] leading-tight font-medium">
                    {story.title}
                  </p>
                  <p className="mt-0.5 text-[0.6875rem] text-muted-foreground">
                    Ch. {entry.chapter} of {story.chapters.length}
                  </p>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${entry.percent}%` }}
                    />
                  </div>
                </Link>
              )
            })}
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2">
              <ClockIcon className="size-4 text-muted-foreground" />
              <h2 className="font-serif text-lg leading-tight font-semibold">Saved for later</h2>
            </div>
            <ul className="mt-1 divide-y divide-border">
              {archived.map((story) => (
                <li key={story.slug}>
                  <StoryRow
                    story={story}
                    action={
                      <Button size="icon-sm" variant="ghost" aria-label="Remove from library">
                        <BookmarkIcon className="fill-accent text-accent" />
                      </Button>
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="lists" className="pt-4">
          <div className="flex flex-col gap-3">
            {READING_LISTS.map((list) => {
              const stories = list.slugs.map(getStory).filter(Boolean)
              const reads = stories.reduce((sum, s) => sum + (s?.reads ?? 0), 0)
              return (
                <Link
                  key={list.name}
                  href="/library"
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-3"
                >
                  {/* Overlapping spines, the way a stack actually looks on a shelf. */}
                  <div className="flex shrink-0 items-center">
                    {stories.slice(0, 3).map((story, i) => (
                      <StoryCover
                        key={story!.slug}
                        src={story!.cover}
                        title={story!.title}
                        sizes="48px"
                        className={i === 0 ? 'w-12' : '-ml-6 w-12'}
                      />
                    ))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-[0.9375rem] font-medium">{list.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {list.slugs.length} stories · {formatCount(reads)} reads
                    </p>
                  </div>
                  <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              )
            })}
            <Button variant="outline" className="h-11 w-full border-dashed">
              <PlusIcon data-icon="inline-start" />
              New reading list
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="finished" className="pt-4">
          <div className="grid grid-cols-3 gap-x-3 gap-y-5">
            {finished.map((story) => (
              <Link key={story.slug} href={`/story/${story.slug}`} className="group">
                <StoryCover
                  src={story.cover}
                  title={story.title}
                  sizes="33vw"
                  className="transition-transform group-hover:-translate-y-1"
                />
                <p className="mt-2 line-clamp-2 font-serif text-[0.875rem] leading-tight font-medium">
                  {story.title}
                </p>
                <Badge variant="secondary" className="mt-1 text-[0.625rem]">
                  Finished
                </Badge>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {finished.length} finished · {formatCount(finished.reduce((s, x) => s + x.reads, 0))}{' '}
            reads between them
          </p>
        </TabsContent>
      </Tabs>
    </>
  )
}
