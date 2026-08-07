import Link from 'next/link'
import { WifiOffIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

export const metadata = {
  title: 'Offline',
  description: 'You are offline. Downloaded chapters are still available.',
}

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <WifiOffIcon />
          </EmptyMedia>
          <EmptyTitle className="font-serif text-2xl">No signal, no problem</EmptyTitle>
          <EmptyDescription>
            This page is not saved to your device yet. Anything you have already opened is still
            readable from your library.
          </EmptyDescription>
        </EmptyHeader>
        <Button render={<Link href="/library" />} nativeButton={false}>
          Open library
        </Button>
      </Empty>
    </main>
  )
}
