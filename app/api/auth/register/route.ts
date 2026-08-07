import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const body = await request.json()
  const { name, handle, email, password } = body as {
    name?: string
    handle?: string
    email?: string
    password?: string
  }

  if (!name || !handle || !email || !password) {
    return new Response('Missing required fields', { status: 400 })
  }

  const existing = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })
  if (existing) {
    return new Response('Email already in use', { status: 409 })
  }

  const hashedPassword = await hash(password, 10)
  await prisma.user.create({
    data: {
      name,
      handle,
      email: email.toLowerCase(),
      password: hashedPassword,
    },
  })

  return new Response('Created', { status: 201 })
}
