'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { SearchIcon, SlidersHorizontalIcon, XIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { StoryRow } from '@/components/story-cards'
import { GENRES, GENRE_META, type Genre, type Story } from '@/lib/stories'
import { cn } from '@/lib/utils'

const SORTS = [
  { key: 'hot', label: 'Hot' },
  { key: 'reads', label: 'Most read' },
  { key: 'new', label: 'Newest' },
  { key: 'short', label: 'Shortest' },
] as const

type SortKey = (typeof SORTS)[number]['key']

export function BrowseExplorer({
  stories,
  initialGenre,
}: {
  stories: Story[]
  initialGenre?: Genre
}) {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState<Genre | null>(initialGenre ?? null)
  const [sort, setSort] = useState<SortKey>('hot')
  const [completedOnly, setCompletedOnly] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = stories.filter((story) => {
      if (genre && story.genre !== genre) return false
      if (completedOnly && story.status !== 'completed') return false
      if (!q) return true
      return (
        story.title.toLowerCase().includes(q) ||
        story.author.toLowerCase().includes(q) ||
        story.tags.some((t) => t.includes(q))
      )
    })
    list = [...list].sort((a, b) => {
      if (sort === 'reads') return b.reads - a.reads
      if (sort === 'new') return b.chapters.length - a.chapters.length
      if (sort === 'short') return a.chapters.length - b.chapters.length
      return b.votes - a.votes
    })
    return list
  }, [stories, query, genre, sort, completedOnly])

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-border bg-background/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur-lg">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Titles, authors, #tags"
            aria-label="Search stories"
            className="h-11 rounded-full pl-9"
          />
          {query ? (
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full"
            >
              <XIcon />
            </Button>
          ) : null}
        </div>
        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">
          {SORTS.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSort(s.key)}
              aria-pressed={sort === s.key}
              className={cn(
                'h-8 shrink-0 rounded-full border px-3 text-[0.8125rem] font-medium transition-colors',
                sort === s.key
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground',
              )}
            >
              {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCompletedOnly((v) => !v)}
            aria-pressed={completedOnly}
            className={cn(
              'flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[0.8125rem] font-medium transition-colors',
              completedOnly
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border text-muted-foreground',
            )}
          >
            <SlidersHorizontalIcon className="size-3.5" />
            Completed only
          </button>
        </div>
      </div>

      <section className="px-4 pt-5">
        <h2 className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Genres
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {GENRES.map((g) => {
            const active = genre === g
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(active ? null : g)}
                aria-pressed={active}
                className={cn(
                  'relative overflow-hidden rounded-xl border p-3 text-left transition-colors',
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card hover:bg-secondary/60',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'ribbon-clip absolute top-0 right-3 h-4 w-2.5',
                    active ? 'bg-accent' : 'bg-border',
                  )}
                />
                <p className="pr-6 font-serif text-[0.9375rem] leading-tight font-medium">{g}</p>
                <p
                  className={cn(
                    'mt-1 line-clamp-2 text-[0.75rem] leading-snug',
                    active ? 'text-primary-foreground/75' : 'text-muted-foreground',
                  )}
                >
                  {GENRE_META[g].blurb}
                </p>
                <p
                  className={cn(
                    'mt-2 text-[0.6875rem] tabular-nums',
                    active ? 'text-primary-foreground/70' : 'text-muted-foreground',
                  )}
                >
                  {GENRE_META[g].count} stories
                </p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="px-4 pt-6 pb-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-xl leading-tight font-semibold">
            {genre ?? 'All stories'}
          </h2>
          <div className="flex items-center gap-2">
            {genre ? (
              <Badge
                variant="secondary"
                render={<button type="button" onClick={() => setGenre(null)} />}
                className="h-7 gap-1 px-2.5"
              >
                Clear
                <XIcon data-icon="inline-end" />
              </Badge>
            ) : null}
            <span className="text-[0.8125rem] text-muted-foreground tabular-nums">
              {results.length}
            </span>
          </div>
        </div>

        {results.length === 0 ? (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchIcon />
              </EmptyMedia>
              <EmptyTitle>No stories match that</EmptyTitle>
              <EmptyDescription>
                Try a looser search, or clear the completed-only filter.
              </EmptyDescription>
            </EmptyHeader>
            <Button variant="outline" onClick={() => { setQuery(''); setGenre(null); setCompletedOnly(false) }}>
              Reset filters
            </Button>
          </Empty>
        ) : (
          <ul className="mt-1 divide-y divide-border">
            {results.map((story) => (
              <li key={story.slug}>
                <StoryRow story={story} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="px-4 pb-6">
        <p className="text-center text-xs text-muted-foreground">
          Looking for something you wrote?{' '}
          <Link href="/write" className="font-medium text-primary underline-offset-4 hover:underline">
            Open your drafts
          </Link>
        </p>
      </div>
    </>
  )
}
