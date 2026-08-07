'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageHeader } from '@/components/page-header'

export default function SignInPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('demo@storyapp.local')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const next = searchParams.get('callbackUrl') ?? '/'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
      callbackUrl: next,
    })
    setLoading(false)
    if (result?.error) {
      setError('Unable to sign in with the provided credentials.')
      return
    }
    router.push(next)
  }

  return (
    <div className="min-h-dvh bg-background px-4 py-6">
      <PageHeader title="Sign in" eyebrow="Access your shelf" />
      <div className="mx-auto mt-8 max-w-md rounded-3xl border border-border bg-card p-6 shadow-[0_20px_60px_rgba(92,61,46,0.08)]">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Use the seeded account or sign in with your existing credentials.
        </p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Need an account? <Link href="/auth/register" className="text-primary hover:underline">Register</Link></p>
        </div>
      </div>
    </div>
  )
}
