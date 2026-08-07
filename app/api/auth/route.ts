import { authOptions } from '@/lib/auth'
import { NextAuthHandler } from 'next-auth/next'

export { authOptions }

export default async function auth(req: Request) {
  return await NextAuthHandler(req, authOptions)
}
