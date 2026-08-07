import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ReaderView } from '@/components/reader-view'
import { getChapterBySlug } from '@/lib/server/stories'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>
}): Promise<Metadata> {
  const { slug, chapter } = await params
  const n = Number(chapter)
  if (!Number.isInteger(n)) return { title: 'Chapter not found' }

  const found = await getChapterBySlug(slug, n)
  if (!found) return { title: 'Chapter not found' }
  return {
    title: `${found.chapter.title} — ${found.story.title}`,
    description: found.story.tagline,
  }
}

export default async function ReadPage({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>
}) {
  const { slug, chapter } = await params
  const n = Number(chapter)
  if (!Number.isInteger(n)) notFound()

  const found = await getChapterBySlug(slug, n)
  if (!found) notFound()

  return <ReaderView story={found.story} chapter={found.chapter} />
}
