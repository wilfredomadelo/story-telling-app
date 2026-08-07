import NextAuth, { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: {
      id: string
      role: 'READER' | 'AUTHOR' | 'ADMIN'
    } & DefaultSession['user']
  }

  interface User {
    id: string
    role: 'READER' | 'AUTHOR' | 'ADMIN'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    user?: {
      id: string
      role: 'READER' | 'AUTHOR' | 'ADMIN'
    }
  }
}
