'use client'

import { useEffect, useState } from 'react'
import { DownloadIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISS_KEY = 'marginalia:install-dismissed'

export function InstallBanner() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) return
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      // iOS Safari.
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    if (standalone) return

    const onPrompt = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallPromptEvent)
      setVisible(true)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)

    // iOS never fires beforeinstallprompt — surface the manual hint instead.
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent)
    if (isIOS) setVisible(true)

    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setVisible(false)
  }

  async function install() {
    if (!prompt) return
    await prompt.prompt()
    const { outcome } = await prompt.userChoice
    if (outcome === 'accepted') dismiss()
  }

  if (!visible) return null

  return (
    <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <DownloadIcon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-tight font-medium">Keep Marginalia on your home screen</p>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
          {prompt
            ? 'Installs in a second. Reads offline after that.'
            : 'Tap Share, then “Add to Home Screen”.'}
        </p>
      </div>
      {prompt ? (
        <Button size="sm" onClick={install}>
          Install
        </Button>
      ) : null}
      <Button size="icon-sm" variant="ghost" onClick={dismiss} aria-label="Dismiss install prompt">
        <XIcon />
      </Button>
    </div>
  )
}
