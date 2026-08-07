'use client'

import { useState } from 'react'
import { BookmarkIcon, Share2Icon, StarIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { formatCount } from '@/lib/stories'
import { cn } from '@/lib/utils'

export function StoryActions({ title, votes }: { title: string; votes: number }) {
  const [saved, setSaved] = useState(false)
  const [voted, setVoted] = useState(false)

  function toggleSave() {
    const next = !saved
    setSaved(next)
    toast(next ? 'Added to your library' : 'Removed from your library', {
      description: next ? `${title} is on your shelf.` : undefined,
    })
  }

  async function share() {
    const url = typeof window === 'undefined' ? '' : window.location.href
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        // The user backed out of the share sheet. Nothing to report.
        return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast('Link copied')
    } catch {
      toast('Could not copy the link')
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant={saved ? 'secondary' : 'outline'}
        className="h-11 flex-1"
        onClick={toggleSave}
        aria-pressed={saved}
      >
        <BookmarkIcon
          data-icon="inline-start"
          className={cn(saved && 'fill-accent text-accent')}
        />
        {saved ? 'In library' : 'Add to library'}
      </Button>
      <Button
        variant="outline"
        className="h-11"
        onClick={() => setVoted((v) => !v)}
        aria-pressed={voted}
        aria-label="Vote for this story"
      >
        <StarIcon data-icon="inline-start" className={cn(voted && 'fill-accent text-accent')} />
        <span className="tabular-nums">{formatCount(votes + (voted ? 1 : 0))}</span>
      </Button>
      <Button variant="outline" size="icon-lg" className="size-11" onClick={share} aria-label="Share story">
        <Share2Icon />
      </Button>
    </div>
  )
}
