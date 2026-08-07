import type { Metadata } from 'next'
import { FileTextIcon, PlusIcon, StarIcon, TrendingUpIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PageHeader } from '@/components/page-header'
import { MY_DRAFTS, formatCount } from '@/lib/stories'

export const metadata: Metadata = {
  title: 'Write',
  description: 'Drafts, chapter progress, and how your published work is doing.',
}

const WEEK = [
  { day: 'M', words: 420 },
  { day: 'T', words: 1180 },
  { day: 'W', words: 260 },
  { day: 'T', words: 0 },
  { day: 'F', words: 1640 },
  { day: 'S', words: 980 },
  { day: 'S', words: 1310 },
]

export default function WritePage() {
  const weekTotal = WEEK.reduce((sum, d) => sum + d.words, 0)
  const peak = Math.max(...WEEK.map((d) => d.words))
  const totalReads = MY_DRAFTS.reduce((sum, d) => sum + d.reads, 0)
  const totalVotes = MY_DRAFTS.reduce((sum, d) => sum + d.votes, 0)

  return (
    <>
      <PageHeader title="Write" eyebrow="Your desk" />

      <div className="flex flex-col gap-8 px-4 py-5">
        {/* Signature element: the week as a bar of ribbons. */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
                This week
              </p>
              <p className="mt-1 font-serif text-3xl leading-none font-semibold tabular-nums">
                {weekTotal.toLocaleString()}
                <span className="ml-1.5 font-sans text-sm font-normal text-muted-foreground">
                  words
                </span>
              </p>
            </div>
            <Badge variant="secondary" className="gap-1">
              <TrendingUpIcon />6 day streak
            </Badge>
          </div>

          <div className="mt-5 flex items-end justify-between gap-2" role="img" aria-label={`Words written per day this week, ${weekTotal} total`}>
            {WEEK.map((d, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-[0.625rem] text-muted-foreground tabular-nums">
                  {d.words > 0 ? d.words : '—'}
                </span>
                <span
                  className="ribbon-clip w-full bg-primary/15"
                  style={{ height: '4rem' }}
                  aria-hidden="true"
                >
                  <span
                    className="ribbon-clip block w-full bg-primary"
                    style={{ height: `${peak > 0 ? (d.words / peak) * 100 : 0}%`, marginTop: `${100 - (peak > 0 ? (d.words / peak) * 100 : 0)}%` }}
                  />
                </span>
                <span className="text-[0.6875rem] text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-card px-4 py-3">
            <p className="text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
              Reads
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums">
              {formatCount(totalReads)}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card px-4 py-3">
            <p className="text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
              Votes
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums">
              {formatCount(totalVotes)}
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold">Your works</h2>
            <Button size="sm" variant="outline">
              <PlusIcon data-icon="inline-start" />
              New story
            </Button>
          </div>

          <ul className="mt-3 flex flex-col gap-3">
            {MY_DRAFTS.map((draft) => (
              <li
                key={draft.title}
                className="rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-lg leading-tight font-semibold">
                      {draft.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {draft.genre} · {draft.updated}
                    </p>
                  </div>
                  <Badge variant={draft.published > 0 ? 'secondary' : 'outline'}>
                    {draft.published > 0 ? 'Published' : 'Draft'}
                  </Badge>
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between text-[0.6875rem] text-muted-foreground">
                    <span>
                      {draft.published} of {draft.chapters} chapters published
                    </span>
                    <span className="tabular-nums">{draft.progress}%</span>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
                    role="progressbar"
                    aria-valuenow={draft.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${draft.title} completion`}
                  >
                    <div className="h-full bg-accent" style={{ width: `${draft.progress}%` }} />
                  </div>
                </div>

                <Separator className="my-3" />

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <FileTextIcon className="size-3" />
                    {draft.words.toLocaleString()} words
                  </span>
                  <span className="flex items-center gap-1">
                    <StarIcon className="size-3" />
                    {formatCount(draft.votes)}
                  </span>
                  <Button size="sm" variant="ghost" className="ml-auto -mr-2">
                    Continue writing
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
