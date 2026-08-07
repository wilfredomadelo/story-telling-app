import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await hash('password', 10)
  const alice = await prisma.user.upsert({
    where: { email: 'demo@storyapp.local' },
    update: {},
    create: {
      name: 'Demo Reader',
      handle: '@demo',
      email: 'demo@storyapp.local',
      password,
    },
  })

  const author = await prisma.user.upsert({
    where: { email: 'author@storyapp.local' },
    update: {},
    create: {
      name: 'Story Author',
      handle: '@author',
      email: 'author@storyapp.local',
      password,
      role: 'AUTHOR',
    },
  })

  const story = await prisma.story.upsert({
    where: { slug: 'the-salt-between-us' },
    update: {},
    create: {
      slug: 'the-salt-between-us',
      title: 'The Salt Between Us',
      tagline: 'One summer, one harbour town, and a key she was supposed to throw away.',
      blurb:
        'Nell Fairweather is sent to a fishing town of nine hundred people for a summer she did not agree to. Cal Deverel has lived there his whole life and has no plans to leave. Between them: a scraped hull, a stolen boat, and the specific cruelty of a season that has to end.',
      cover: '/covers/salt-between-us.png',
      genre: 'Romance',
      status: 'ONGOING',
      mature: false,
      reads: 2940112,
      votes: 184302,
      comments: 21884,
      tags: ['slowburn', 'smalltown', 'summer', 'firstlove', 'seaside'],
      authorId: author.id,
      chapters: {
        create: [
          {
            number: 1,
            title: 'Harbour Street',
            content: 'The tide came in the way bad news does — quietly, and then all at once, and then it was around your ankles and you had nowhere dry to stand.\n\nNell had been sitting on the end of the Harbour Street dock for forty minutes, which was thirty-eight minutes longer than she had planned. She had come to throw something away. The something was still in her pocket, and the pocket was still warm, and she was beginning to suspect that she was not the sort of person who threw things away.\n\n"You\'re in my spot," said a voice behind her.\n\nShe did not turn around. "The ocean is very large."\n\n"The ocean is enormous. The spot is specific." Footsteps on old wood, unhurried, the particular creak of a plank she had already decided to avoid. A boy sat down two feet away, close enough to be companionable, far enough to be deniable. He had a paper bag of chips and the expression of someone who had been told to be somewhere else.\n\nHe held the bag out. Salt caught the light on the rim of it.\n\n"I don\'t know you," Nell said.\n\n"That\'s the best time to accept food from someone," he said. "Before you have reasons."\n\nShe took a chip. It was too hot and too salty and it was, she would think much later, the exact moment the summer turned from a thing that was happening to her into a thing she was part of.\n\nOut past the breakwater the water went from green to the colour of an old coin. Somewhere behind them the town started its evening noises — a screen door, a gull arguing with another gull, someone\'s radio finding a station and losing it again.\n\n"Cal," he said, around a mouthful.\n\n"Nell."\n\n"Nell," he repeated, testing it, the way you test a step you\'re not sure will hold your weight. "Okay. What are we throwing in the sea?"\n\nShe looked at him then. He had sand on one eyebrow and no intention of leaving.\n\n"Nothing," she said, and closed her hand around the thing in her pocket, and the tide came in a little further.',
            words: 1450,
            published: new Date('2026-04-02T00:00:00.000Z'),
          },
        ],
      },
    },
  })

  await prisma.libraryItem.upsert({
    where: { userId_storyId: { userId: alice.id, storyId: story.id } },
    update: {},
    create: {
      userId: alice.id,
      storyId: story.id,
    },
  })
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
