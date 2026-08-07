import type { Metadata } from 'next'
import { BrowseExplorer } from '@/components/browse-explorer'
import { GENRES } from '@/lib/stories'
import { getStoriesByGenre } from '@/lib/server/stories'

export const metadata: Metadata = {
  title: 'Browse',
  description: 'Search serialized stories by title, author, tag or genre.',
}

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ genre?: string }>
}) {
  const { genre } = await searchParams
  const initialGenre = GENRES.find((g) => g === genre)
  const stories = await getStoriesByGenre(genre)

  return <BrowseExplorer stories={stories} initialGenre={initialGenre} />
}
