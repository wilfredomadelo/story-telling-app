import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BellIcon,
  BookmarkIcon,
  ChevronRightIcon,
  DownloadIcon,
  SettingsIcon,
  ShieldIcon,
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/page-header'
import { StoryTile } from '@/components/story-cards'
import { ThemeToggle } from '@/components/theme-toggle'
import { READING_LISTS, STORIES, formatCount, initials } from '@/lib/stories'

export const metadata: Metadata = {
  title: 'You',
  description: 'Your reading stats, lists, and app settings.',
}

const READER = {
  name: 'Wren Adeyemi',
  handle: '@wrenreads',
  bio: 'Reads too fast, comments too much. Currently deep in a seaside romance I will not shut up about.',
  since: 'Reading here since 2023',
  following: 214,
  followers: 1_482,
  minutes: 41_820,
}

const SETTINGS = [
  { icon: DownloadIcon, label: 'Offline downloads', meta: '9 chapters saved' },
  { icon: BellIcon, label: 'Notifications', meta: 'New chapters only' },
  { icon: ShieldIcon, label: 'Mature content', meta: 'Ask each time' },
  { icon: SettingsIcon, label: 'Account & privacy', meta: undefined },
]

export default function ProfilePage() {
  const finished = STORIES.filter((s) => s.status === 'completed')

  return (
    <>
      <PageHeader
        title="You"
        eyebrow={READER.handle}
        actions={
          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <Button size="icon-lg" variant="ghost" aria-label="Settings">
              <SettingsIcon />
            </Button>
          </div>
        }
      />

      <div className="flex flex-col gap-8 px-4 py-5">
        <section className="flex items-start gap-4">
          <Avatar className="size-16 border border-border">
            <AvatarFallback className="bg-primary font-serif text-xl text-primary-foreground">
              {initials(READER.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h2 className="font-serif text-2xl leading-tight font-semibold">{READER.name}</h2>
            <p className="text-xs text-muted-foreground">{READER.since}</p>
            <p className="mt-2 text-[0.8125rem] leading-snug text-pretty text-muted-foreground">
              {READER.bio}
            </p>
          </div>
        </section>

        <section className="flex items-stretch rounded-2xl border border-border bg-card">
          {[
            { label: 'Minutes read', value: formatCount(READER.minutes) },
            { label: 'Following', value: String(READER.following) },
            { label: 'Followers', value: formatCount(READER.followers) },
          ].map((stat, i) => (
            <div key={stat.label} className="flex flex-1 items-center">
              {i > 0 ? <Separator orientation="vertical" className="h-10" /> : null}
              <div className="flex-1 px-3 py-4 text-center">
                <p className="font-serif text-xl leading-none font-semibold tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-[0.6875rem] text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </section>

        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold">Reading lists</h2>
            <Button
              size="sm"
              variant="ghost"
              render={<Link href="/library" />}
              nativeButton={false}
            >
              Manage
            </Button>
          </div>
          <ul className="mt-2 flex flex-col">
            {READING_LISTS.map((list) => (
              <li key={list.name}>
                <Link
                  href="/library"
                  className="flex items-center gap-3 border-b border-border py-3 last:border-0"
                >
                  <span className="ribbon-clip flex h-9 w-6 shrink-0 items-start justify-center bg-secondary pt-1">
                    <BookmarkIcon className="size-3 text-muted-foreground" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-medium">{list.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {list.slugs.length} {list.slugs.length === 1 ? 'story' : 'stories'}
                    </span>
                  </span>
                  <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex items-baseline gap-2">
            <h2 className="font-serif text-xl font-semibold">Finished</h2>
            <Badge variant="outline" className="text-[0.6875rem]">
              {finished.length}
            </Badge>
          </div>
          <div className="no-scrollbar -mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
            {finished.map((story) => (
              <StoryTile key={story.slug} story={story} progress={100} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold">Settings</h2>
          <ul className="mt-2 flex flex-col">
            {SETTINGS.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 border-b border-border py-3.5 text-left last:border-0"
                  >
                    <Icon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="flex-1 text-[0.9375rem]">{item.label}</span>
                    {item.meta ? (
                      <span className="text-xs text-muted-foreground">{item.meta}</span>
                    ) : null}
                    <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </>
  )
}
