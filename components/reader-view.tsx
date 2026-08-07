'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ListIcon,
  MessageSquareIcon,
  StarIcon,
  TypeIcon,
  XIcon,
} from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Chapter, Story } from '@/lib/stories'
import { formatCount } from '@/lib/stories'
import { cn } from '@/lib/utils'

type ReaderTheme = 'paper' | 'sepia' | 'night'
type ReaderFont = 'serif' | 'sans'

type Prefs = {
  theme: ReaderTheme
  font: ReaderFont
  size: number
  leading: number
}

const DEFAULTS: Prefs = { theme: 'paper', font: 'serif', size: 19, leading: 1.75 }
const PREFS_KEY = 'marginalia:reader'

export function ReaderView({ story, chapter }: { story: Story; chapter: Chapter }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS)
  const [chromeVisible, setChromeVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const [voted, setVoted] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY)
      if (raw) setPrefs({ ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) })
    } catch {
      // Corrupt prefs are not worth a broken reader.
    }
  }, [])

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((current) => {
      const next = { ...current, ...patch }
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next))
      } catch {
        // Ignore quota / private mode.
      }
      return next
    })
  }, [])

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const prev = story.chapters.find((c) => c.n === chapter.n - 1)
  const next = story.chapters.find((c) => c.n === chapter.n + 1)
  const minutes = Math.max(1, Math.round(chapter.words / 230))

  return (
    <div
      data-reader-theme={prefs.theme}
      className="paper-grain min-h-dvh transition-colors duration-300"
      style={{ background: 'var(--reader-bg)', color: 'var(--reader-fg)' }}
    >
      {/* Reading progress. The only chrome that never hides. */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5">
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          chromeVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0',
        )}
        style={{ background: 'var(--reader-bg)' }}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-1 px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
          <Button
            size="icon-lg"
            variant="ghost"
            render={<Link href={`/story/${story.slug}`} />}
            nativeButton={false}
            aria-label="Back to story"
          >
            <ChevronLeftIcon />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.8125rem] font-medium">{story.title}</p>
            <p className="truncate text-[0.6875rem] opacity-60">
              Part {chapter.n} of {story.chapters.length} · {minutes} min
            </p>
          </div>
          <ChapterListDrawer story={story} current={chapter.n} />
          <TypographyDrawer prefs={prefs} update={update} />
        </div>
        <Separator className="opacity-40" />
      </header>

      <article
        className="mx-auto max-w-[38rem] px-6 pt-24 pb-32"
        onClick={() => setChromeVisible((v) => !v)}
      >
        <p className="text-[0.6875rem] font-medium tracking-[0.18em] uppercase opacity-55">
          Part {chapter.n}
        </p>
        <h1
          className={cn(
            'mt-2 text-3xl leading-[1.1] font-semibold text-balance',
            prefs.font === 'serif' ? 'font-serif' : 'font-sans',
          )}
        >
          {chapter.title}
        </h1>
        <p className="mt-3 text-[0.8125rem] opacity-60">
          {story.title} · {story.author} · published {chapter.published}
        </p>

        {/* A ruled break, like a printed page. */}
        <div aria-hidden="true" className="mt-6 mb-8 flex items-center gap-2">
          <span className="h-px flex-1" style={{ background: 'currentColor', opacity: 0.18 }} />
          <span className="ribbon-clip h-3 w-2 bg-accent" />
          <span className="h-px flex-1" style={{ background: 'currentColor', opacity: 0.18 }} />
        </div>

        <div
          className={cn(
            'flex flex-col',
            prefs.font === 'serif' ? 'font-serif' : 'font-sans',
          )}
          style={{ fontSize: `${prefs.size}px`, lineHeight: prefs.leading }}
        >
          {chapter.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={cn(
                'text-pretty',
                i > 0 && 'mt-[0.9em]',
                // Drop the first line into a small-caps opening, the way print does.
                i === 0 && 'first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.8] first-letter:font-semibold',
              )}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t pt-8" style={{ borderColor: 'currentColor', borderTopColor: 'color-mix(in oklab, currentColor 18%, transparent)' }}>
          <p className="text-center text-[0.8125rem] opacity-60 text-pretty">
            {next
              ? `Part ${next.n}: ${next.title}`
              : story.status === 'ongoing'
                ? 'That is everything so far. New parts on Wednesdays.'
                : 'The end. Thank you for reading.'}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="h-10"
              onClick={(event) => {
                event.stopPropagation()
                setVoted((v) => !v)
                if (!voted) toast('Vote counted', { description: `${chapter.title}` })
              }}
              aria-pressed={voted}
            >
              <StarIcon data-icon="inline-start" className={cn(voted && 'fill-accent text-accent')} />
              {formatCount(Math.round(story.votes / story.chapters.length) + (voted ? 1 : 0))}
            </Button>
            <Button
              variant="outline"
              className="h-10"
              render={<Link href={`/story/${story.slug}`} />}
              nativeButton={false}
            >
              <MessageSquareIcon data-icon="inline-start" />
              Comments
            </Button>
          </div>
        </div>
      </article>

      <footer
        className={cn(
          'fixed inset-x-0 bottom-0 z-40 transition-all duration-300',
          chromeVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0',
        )}
        style={{ background: 'var(--reader-bg)' }}
      >
        <Separator className="opacity-40" />
        <div className="mx-auto flex max-w-2xl items-center gap-2 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {prev ? (
            <Button
              variant="ghost"
              className="h-11 flex-1 justify-start"
              render={<Link href={`/read/${story.slug}/${prev.n}`} />}
              nativeButton={false}
            >
              <ChevronLeftIcon data-icon="inline-start" />
              <span className="truncate">Part {prev.n}</span>
            </Button>
          ) : (
            <span className="flex-1" />
          )}
          <span className="shrink-0 text-xs tabular-nums opacity-60">
            {Math.round(progress)}%
          </span>
          {next ? (
            <Button
              className="h-11 flex-1 justify-end"
              render={<Link href={`/read/${story.slug}/${next.n}`} />}
              nativeButton={false}
            >
              <span className="truncate">Next part</span>
              <ChevronRightIcon data-icon="inline-end" />
            </Button>
          ) : (
            <Button
              variant="outline"
              className="h-11 flex-1"
              render={<Link href={`/story/${story.slug}`} />}
              nativeButton={false}
            >
              Back to story
            </Button>
          )}
        </div>
      </footer>
    </div>
  )
}

function ChapterListDrawer({ story, current }: { story: Story; current: number }) {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger
        render={<Button size="icon-lg" variant="ghost" />}
        aria-label="Table of contents"
      >
        <ListIcon />
      </DrawerTrigger>
      <DrawerContent className="max-h-[80dvh]">
        <DrawerHeader className="flex-row items-center justify-between gap-2">
          <DrawerTitle className="font-serif text-lg">Table of contents</DrawerTitle>
          <DrawerClose render={<Button size="icon-sm" variant="ghost" />} aria-label="Close">
            <XIcon />
          </DrawerClose>
        </DrawerHeader>
        <ol className="overflow-y-auto px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {story.chapters.map((c) => (
            <li key={c.n}>
              <DrawerClose
                render={<Link href={`/read/${story.slug}/${c.n}`} />}
                nativeButton={false}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left',
                  c.n === current && 'bg-secondary',
                )}
              >
                <span className="w-5 shrink-0 font-serif text-sm text-muted-foreground tabular-nums">
                  {c.n}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.9375rem] font-medium">{c.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {Math.max(1, Math.round(c.words / 230))} min
                  </span>
                </span>
                {c.n === current ? (
                  <Badge className="shrink-0 bg-accent text-accent-foreground">Reading</Badge>
                ) : null}
              </DrawerClose>
            </li>
          ))}
        </ol>
      </DrawerContent>
    </Drawer>
  )
}

function TypographyDrawer({
  prefs,
  update,
}: {
  prefs: Prefs
  update: (patch: Partial<Prefs>) => void
}) {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger
        render={<Button size="icon-lg" variant="ghost" />}
        aria-label="Reading settings"
      >
        <TypeIcon />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="flex-row items-center justify-between gap-2">
          <DrawerTitle className="font-serif text-lg">Reading settings</DrawerTitle>
          <DrawerClose render={<Button size="icon-sm" variant="ghost" />} aria-label="Close">
            <XIcon />
          </DrawerClose>
        </DrawerHeader>
        <div className="flex flex-col gap-6 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Page
            </p>
            <ToggleGroup
              value={[prefs.theme]}
              onValueChange={(value) => {
                const theme = value[0] as ReaderTheme | undefined
                if (theme) update({ theme })
              }}
              variant="outline"
              className="w-full"
            >
              {(['paper', 'sepia', 'night'] as const).map((theme) => (
                <ToggleGroupItem key={theme} value={theme} className="h-10 flex-1 capitalize">
                  {theme}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              Typeface
            </p>
            <ToggleGroup
              value={[prefs.font]}
              onValueChange={(value) => {
                const font = value[0] as ReaderFont | undefined
                if (font) update({ font })
              }}
              variant="outline"
              className="w-full"
            >
              <ToggleGroupItem value="serif" className="h-10 flex-1 font-serif">
                Serif
              </ToggleGroupItem>
              <ToggleGroupItem value="sans" className="h-10 flex-1 font-sans">
                Sans
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                Text size
              </p>
              <span className="text-xs text-muted-foreground tabular-nums">{prefs.size}px</span>
            </div>
            <Slider
              value={prefs.size}
              min={15}
              max={26}
              step={1}
              onValueChange={(value) => update({ size: Array.isArray(value) ? value[0] : value })}
              aria-label="Text size"
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                Line spacing
              </p>
              <span className="text-xs text-muted-foreground tabular-nums">
                {prefs.leading.toFixed(2)}
              </span>
            </div>
            <Slider
              value={prefs.leading}
              min={1.4}
              max={2.2}
              step={0.05}
              onValueChange={(value) =>
                update({ leading: Array.isArray(value) ? value[0] : value })
              }
              aria-label="Line spacing"
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
