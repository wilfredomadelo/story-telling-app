import { prisma } from '@/lib/prisma'
import type { Story, Chapter, Genre } from '@/lib/stories'
import type { StoryStatus as PrismaStoryStatus } from '@prisma/client'

const genreMap: Record<string, Genre> = {
  Romance: 'Romance',
  Fantasy: 'Fantasy',
  ScienceFiction: 'Science Fiction',
  TeenFiction: 'Teen Fiction',
  Paranormal: 'Paranormal',
  Mystery: 'Mystery',
  Adventure: 'Adventure',
  Contemporary: 'Contemporary',
}

const statusMap: Record<PrismaStoryStatus, Story['status']> = {
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
}

function mapChapter(chapter: { number: number; title: string; content: string; words: number; published: Date }): Chapter {
  return {
    n: chapter.number,
    title: chapter.title,
    words: chapter.words,
    published: chapter.published.toISOString().slice(0, 10),
    paragraphs: chapter.content.split(/\n\n/),
  }
}

function mapStory(story: {
  id: string
  slug: string
  title: string
  author: { name: string | null; handle: string | null }
  cover: string
  genre: string
  tagline: string
  blurb: string
  tags: string[]
  reads: number
  votes: number
  comments: number
  status: PrismaStoryStatus
  mature: boolean
  updatedAt: Date
  createdAt: Date
  chapters: Array<{
    number: number
    title: string
    content: string
    words: number
    published: Date
  }>
}): Story {
  return {
    id: story.id,
    slug: story.slug,
    title: story.title,
    author: story.author.name ?? story.author.handle ?? 'Unknown',
    handle: story.author.handle ?? '@unknown',
    cover: story.cover,
    genre: genreMap[story.genre] ?? 'Contemporary',
    tagline: story.tagline,
    blurb: story.blurb,
    tags: story.tags,
    reads: story.reads,
    votes: story.votes,
    comments: story.comments,
    status: statusMap[story.status],
    updated: new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(story.updatedAt),
    mature: story.mature,
    chapters: story.chapters.map(mapChapter),
  }
}

export async function getStories() {
  const stories = await prisma.story.findMany({
    include: {
      author: true,
      chapters: { orderBy: { number: 'asc' } },
    },
    orderBy: { updatedAt: 'desc' },
  })
  return stories.map(mapStory)
}

export async function getStoryBySlug(slug: string) {
  const story = await prisma.story.findUnique({
    where: { slug },
    include: {
      author: true,
      chapters: { orderBy: { number: 'asc' } },
    },
  })
  return story ? mapStory(story) : null
}

export async function getChapterBySlug(slug: string, number: number) {
  const story = await prisma.story.findUnique({
    where: { slug },
    include: {
      author: true,
      chapters: { orderBy: { number: 'asc' } },
    },
  })
  if (!story) return null
  const chapter = story.chapters.find((item) => item.number === number)
  if (!chapter) return null

  return {
    story: mapStory(story),
    chapter: mapChapter(chapter),
  }
}

export async function getStoriesByGenre(genre?: string) {
  if (!genre) return getStories()
  const stories = await prisma.story.findMany({
    where: { genre: genre as any },
    include: { author: true, chapters: { orderBy: { number: 'asc' } } },
    orderBy: { updatedAt: 'desc' },
  })
  return stories.map(mapStory)
}

export async function getLibraryStories(userId: string) {
  const items = await prisma.libraryItem.findMany({
    where: { userId },
    include: {
      story: {
        include: { author: true, chapters: { orderBy: { number: 'asc' } } },
      },
    },
    orderBy: { addedAt: 'desc' },
  })
  return items.map((item) => mapStory(item.story))
}

export async function getAuthorStories(userId: string) {
  const stories = await prisma.story.findMany({
    where: { authorId: userId },
    include: { author: true, chapters: { orderBy: { number: 'asc' } } },
    orderBy: { updatedAt: 'desc' },
  })
  return stories.map(mapStory)
}
