import { getCurrentSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getCurrentSession()
  if (!session?.user?.id) {
    return new Response('Unauthorized', { status: 401 })
  }

  const items = await prisma.libraryItem.findMany({
    where: { userId: session.user.id },
    include: {
      story: true,
    },
    orderBy: { addedAt: 'desc' },
  })

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: Request) {
  const session = await getCurrentSession()
  if (!session?.user?.id) {
    return new Response('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const storyId = body.storyId as string | undefined
  if (!storyId) {
    return new Response('Missing storyId', { status: 400 })
  }

  await prisma.libraryItem.upsert({
    where: { userId_storyId: { userId: session.user.id, storyId } },
    update: {},
    create: {
      userId: session.user.id,
      storyId,
    },
  })

  return new Response('Added', { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await getCurrentSession()
  if (!session?.user?.id) {
    return new Response('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const storyId = body.storyId as string | undefined
  if (!storyId) {
    return new Response('Missing storyId', { status: 400 })
  }

  await prisma.libraryItem.deleteMany({
    where: { userId: session.user.id, storyId },
  })

  return new Response('Removed', { status: 200 })
}
