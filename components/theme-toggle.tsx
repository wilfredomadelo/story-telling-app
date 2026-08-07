'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { MoonStarIcon, SunIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = mounted
    ? resolvedTheme === 'system'
      ? theme
      : resolvedTheme || theme
    : 'light'
  const isDark = currentTheme === 'dark'

  return (
    <Button
      size="icon-lg"
      variant="ghost"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? <SunIcon /> : <MoonStarIcon />}
    </Button>
  )
}
