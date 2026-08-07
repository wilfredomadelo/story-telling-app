export type Chapter = {
  n: number
  title: string
  words: number
  published: string
  paragraphs: string[]
}

export type Story = {
  id: string
  slug: string
  title: string
  author: string
  handle: string
  cover: string
  genre: Genre
  tagline: string
  blurb: string
  tags: string[]
  reads: number
  votes: number
  comments: number
  status: 'ongoing' | 'completed'
  updated: string
  mature: boolean
  chapters: Chapter[]
}

export const GENRES = [
  'Romance',
  'Fantasy',
  'Science Fiction',
  'Teen Fiction',
  'Paranormal',
  'Mystery',
  'Adventure',
  'Contemporary',
] as const

export type Genre = (typeof GENRES)[number]

export const GENRE_META: Record<Genre, { count: string; blurb: string }> = {
  Romance: { count: '2.1M', blurb: 'Slow burns, second chances, and one bed' },
  Fantasy: { count: '1.7M', blurb: 'Courts, curses, and inconvenient prophecies' },
  'Science Fiction': { count: '840K', blurb: 'Far futures and quiet apocalypses' },
  'Teen Fiction': { count: '1.3M', blurb: 'Hallways, group chats, first everything' },
  Paranormal: { count: '960K', blurb: 'Wolves, ghosts, and things at the window' },
  Mystery: { count: '612K', blurb: 'Small towns keeping large secrets' },
  Adventure: { count: '488K', blurb: 'Maps with one corner torn off' },
  Contemporary: { count: '755K', blurb: 'Ordinary lives, sharpened' },
}

function paras(seed: string[]): string[] {
  return seed
}

const saltCh1 = paras([
  'The tide came in the way bad news does — quietly, and then all at once, and then it was around your ankles and you had nowhere dry to stand.',
  'Nell had been sitting on the end of the Harbour Street dock for forty minutes, which was thirty-eight minutes longer than she had planned. She had come to throw something away. The something was still in her pocket, and the pocket was still warm, and she was beginning to suspect that she was not the sort of person who threw things away.',
  '"You\'re in my spot," said a voice behind her.',
  'She did not turn around. "The ocean is very large."',
  '"The ocean is enormous. The spot is specific." Footsteps on old wood, unhurried, the particular creak of a plank she had already decided to avoid. A boy sat down two feet away, close enough to be companionable, far enough to be deniable. He had a paper bag of chips and the expression of someone who had been told to be somewhere else.',
  'He held the bag out. Salt caught the light on the rim of it.',
  '"I don\'t know you," Nell said.',
  '"That\'s the best time to accept food from someone," he said. "Before you have reasons."',
  'She took a chip. It was too hot and too salty and it was, she would think much later, the exact moment the summer turned from a thing that was happening to her into a thing she was part of.',
  'Out past the breakwater the water went from green to the colour of an old coin. Somewhere behind them the town started its evening noises — a screen door, a gull arguing with another gull, someone\'s radio finding a station and losing it again.',
  '"Cal," he said, around a mouthful.',
  '"Nell."',
  '"Nell," he repeated, testing it, the way you test a step you\'re not sure will hold your weight. "Okay. What are we throwing in the sea?"',
  'She looked at him then. He had sand on one eyebrow and no intention of leaving.',
  '"Nothing," she said, and closed her hand around the thing in her pocket, and the tide came in a little further.',
])

const saltCh2 = paras([
  'The thing about a town of nine hundred people is that everyone already knows your business; the only variable is which version they got.',
  'By Tuesday, three separate people had told Nell that she was "the girl staying at the Pearsons\'," which was true, and one had told her she was "the one whose mother left," which was also true, and much less useful as an introduction.',
  'She found Cal on the slipway scraping barnacles off a hull with a tool that looked medieval.',
  '"Do you actually work here," she asked, "or do you just haunt the waterfront?"',
  '"Both. It\'s a family business." He didn\'t look up. "There\'s a second scraper by the shed if you\'re staying."',
  'She stayed. It was harder than it looked and louder than she expected, a sound like something being convinced. After a while the silence between them stopped needing to be filled, and that was worse, because it meant she had time to think.',
  '"Everyone here is so certain about me," she said.',
  '"Everyone here is certain about everyone. It\'s a hobby." He flicked a barnacle into the water. "You get to pick which parts you answer to."',
  'The gulls went up all at once, the way they do for no reason at all, and the sound of them filled the harbour like applause for something neither of them had done yet.',
])

const saltCh3 = paras([
  'They took the boat out on the last Thursday in July, which was against at least two rules and possibly a law.',
  'The engine coughed twice and then settled into a low working hum, and the town shrank behind them into a line of white shapes, and Nell understood for the first time why people went to sea to think.',
  '"There," Cal said, cutting the engine. "Listen."',
  'She listened. Nothing. Water against fibreglass. Her own pulse.',
  '"I don\'t hear anything."',
  '"Right," he said, and grinned, and lay back along the bench with his arms behind his head as if he had proved a point of enormous importance.',
  'She lay back too. Above them the sky did the thing it does at that hour where it can\'t decide, going from lilac to something warmer at the edges, and the boat turned slowly with the current so the horizon moved around them like a hand on a clock.',
  'She took the thing out of her pocket. A house key, worn smooth, to a door on the other side of the country that had a different family behind it now.',
  '"Okay," she said.',
  'It made almost no sound at all going in.',
])

function filler(title: string, i: number): string[] {
  return [
    `The morning arrived the way mornings do when you have not slept — sideways, and full of opinions.`,
    `${title} was not a place so much as a habit, and habits, as anyone will tell you, are harder to leave than places.`,
    'She counted the things she was sure of. It took less time than she wanted it to.',
    'Somewhere below, a door opened and did not close. That was the first thing. The second thing was the smell of rain on stone, which was impossible, because it had not rained in eleven weeks.',
    `"You came back," said the voice, and it was not surprised, and that was the worst part of all.`,
    `Chapter ${i} ended, as most of them did, with a decision she would spend the next one regretting.`,
  ]
}

function makeChapters(
  titles: string[],
  bodies: (string[] | null)[],
  startDate: number,
): Chapter[] {
  return titles.map((title, i) => {
    const paragraphs = bodies[i] ?? filler(title, i + 1)
    return {
      n: i + 1,
      title,
      words: 1400 + ((i * 617) % 1900),
      published: new Date(startDate + i * 6.2 * 86400000).toISOString().slice(0, 10),
      paragraphs,
    }
  })
}

export const STORIES: Story[] = [
  {
    slug: 'the-salt-between-us',
    title: 'The Salt Between Us',
    author: 'Mira Ashcombe',
    handle: '@mirawrites',
    cover: '/covers/salt-between-us.png',
    genre: 'Romance',
    tagline: 'One summer, one harbour town, and a key she was supposed to throw away.',
    blurb:
      'Nell Fairweather is sent to a fishing town of nine hundred people for a summer she did not agree to. Cal Deverel has lived there his whole life and has no plans to leave. Between them: a scraped hull, a stolen boat, and the specific cruelty of a season that has to end.',
    tags: ['slowburn', 'smalltown', 'summer', 'firstlove', 'seaside'],
    reads: 2_940_112,
    votes: 184_302,
    comments: 21_884,
    status: 'ongoing',
    updated: '2 hours ago',
    mature: false,
    chapters: makeChapters(
      [
        'Harbour Street',
        'Barnacles',
        'The Last Thursday in July',
        'Nine Hundred People',
        'Low Tide',
        'What the Gulls Said',
        'Storm Glass',
      ],
      [saltCh1, saltCh2, saltCh3, null, null, null, null],
      Date.UTC(2026, 3, 2),
    ),
  },
  {
    slug: 'ashen-crown',
    title: 'Ashen Crown',
    author: 'D. R. Volkov',
    handle: '@drvolkov',
    cover: '/covers/ashen-crown.png',
    genre: 'Fantasy',
    tagline: 'The kingdom burned. Someone has to wear what is left.',
    blurb:
      'Eleven days after the fires, a scullery girl walks out of the ruins of Varr holding a crown that three armies are looking for. She does not want it. She has, unfortunately, already put it on.',
    tags: ['epicfantasy', 'enemiestolovers', 'court', 'war', 'magic'],
    reads: 5_112_770,
    votes: 402_913,
    comments: 58_204,
    status: 'ongoing',
    updated: 'Yesterday',
    mature: false,
    chapters: makeChapters(
      [
        'Eleven Days After',
        'The Weight of It',
        'Three Armies',
        'A Debt in Ash',
        'The Long Table',
        'Embers',
      ],
      [null, null, null, null, null, null],
      Date.UTC(2026, 2, 14),
    ),
  },
  {
    slug: 'midnight-frequency',
    title: 'Midnight Frequency',
    author: 'Junsu Park',
    handle: '@junsu.p',
    cover: '/covers/midnight-frequency.png',
    genre: 'Science Fiction',
    tagline: 'Every night at 12:04, the tower broadcasts a name. Last night it was mine.',
    blurb:
      'The transmitter on Beacon Hill has been dead for thirty years. It is also, every night, saying something. Wren has recorded four hundred and six broadcasts. She has decoded one.',
    tags: ['scifi', 'mystery', 'smalltown', 'signal', 'slowburn'],
    reads: 1_204_558,
    votes: 96_441,
    comments: 12_073,
    status: 'ongoing',
    updated: '3 days ago',
    mature: false,
    chapters: makeChapters(
      ['12:04', 'Four Hundred and Six', 'Carrier Wave', 'The Hill', 'Static'],
      [null, null, null, null, null],
      Date.UTC(2026, 3, 20),
    ),
  },
  {
    slug: 'paper-boyfriends',
    title: 'Paper Boyfriends',
    author: 'Lola Beaumont',
    handle: '@lolawrote',
    cover: '/covers/paper-boyfriends.png',
    genre: 'Teen Fiction',
    tagline: 'She invented three fake boyfriends. Two of them showed up.',
    blurb:
      'To end an interrogation about her love life, Priya Raman folded up three imaginary boys and handed them to her aunties. It worked beautifully for eight months. Then someone started answering to the names.',
    tags: ['romcom', 'humor', 'fakedating', 'family', 'highschool'],
    reads: 3_681_940,
    votes: 288_112,
    comments: 44_506,
    status: 'completed',
    updated: '1 week ago',
    mature: false,
    chapters: makeChapters(
      [
        'Three Boys, Zero Boys',
        'Aunty Radar',
        'The One Who Answered',
        'Group Chat Emergency',
        'Folded',
        'Unfolded',
      ],
      [null, null, null, null, null, null],
      Date.UTC(2026, 1, 8),
    ),
  },
  {
    slug: 'nine-lives-of-rue',
    title: 'Nine Lives of Rue',
    author: 'Ivo Marchetti',
    handle: '@ivomarch',
    cover: '/covers/nine-lives-of-rue.png',
    genre: 'Paranormal',
    tagline: 'Eight are spent. She is being extremely careful with the ninth.',
    blurb:
      'Rue has died eight times in the city of Ferrovia and come back each time slightly less human. The ninth is the one that sticks. Someone in the fifth district knows this, and is counting.',
    tags: ['urbanfantasy', 'antihero', 'city', 'curse', 'noir'],
    reads: 894_233,
    votes: 71_002,
    comments: 8_419,
    status: 'ongoing',
    updated: '5 days ago',
    mature: true,
    chapters: makeChapters(
      ['The Eighth', 'Fire Escape', 'Fifth District', 'Counting'],
      [null, null, null, null],
      Date.UTC(2026, 4, 1),
    ),
  },
  {
    slug: 'the-quiet-wolf',
    title: 'The Quiet Wolf',
    author: 'Hanne Sørvik',
    handle: '@hannesorvik',
    cover: '/covers/the-quiet-wolf.png',
    genre: 'Paranormal',
    tagline: 'The pack speaks for him. He has never once needed them to.',
    blurb:
      'Ash has not spoken in four years, which the pack reads as weakness and the forest reads as courtesy. When a surveyor arrives to map the ridge, the silence becomes a liability.',
    tags: ['werewolf', 'slowburn', 'forest', 'pack', 'mute'],
    reads: 4_207_881,
    votes: 351_664,
    comments: 39_115,
    status: 'ongoing',
    updated: '6 hours ago',
    mature: false,
    chapters: makeChapters(
      ['Four Years of Nothing', 'The Surveyor', 'Ridge Line', 'Mist', 'What He Would Say'],
      [null, null, null, null, null],
      Date.UTC(2026, 3, 11),
    ),
  },
  {
    slug: 'bitter-orange',
    title: 'Bitter Orange',
    author: 'Teodora Ilić',
    handle: '@teoilic',
    cover: '/covers/bitter-orange.png',
    genre: 'Contemporary',
    tagline: 'A restaurant, two sisters, and a recipe neither of them will write down.',
    blurb:
      'When their mother dies, Vesna inherits the restaurant and Anka inherits the debts. Neither inherits the recipe. Over one long winter service, they cook their way toward saying it out loud.',
    tags: ['literary', 'family', 'food', 'grief', 'sisters'],
    reads: 512_044,
    votes: 48_770,
    comments: 5_902,
    status: 'completed',
    updated: '2 weeks ago',
    mature: false,
    chapters: makeChapters(
      ['Mise en Place', 'Service', 'The Debts', 'Winter Menu', 'Written Down'],
      [null, null, null, null, null],
      Date.UTC(2025, 11, 2),
    ),
  },
  {
    slug: 'vault-of-small-gods',
    title: 'Vault of Small Gods',
    author: 'Kwame Osei-Bonsu',
    handle: '@kwameob',
    cover: '/covers/vault-of-small-gods.png',
    genre: 'Adventure',
    tagline: 'Nobody worships them anymore. They are extremely annoyed about it.',
    blurb:
      'A cartographer with a forged licence and a debt collector with a lantern break into a vault where forgotten gods were filed away. The gods would like a word. Several words, actually.',
    tags: ['adventure', 'humor', 'gods', 'heist', 'duo'],
    reads: 1_733_297,
    votes: 141_558,
    comments: 17_640,
    status: 'ongoing',
    updated: '4 days ago',
    mature: false,
    chapters: makeChapters(
      ['A Forged Licence', 'The Keyhole', 'Filed Away', 'Small Gods, Large Opinions', 'Interest'],
      [null, null, null, null, null],
      Date.UTC(2026, 2, 28),
    ),
  },
]

export function getStory(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug)
}

export function getChapter(slug: string, n: number) {
  const story = getStory(slug)
  if (!story) return undefined
  const chapter = story.chapters.find((c) => c.n === n)
  if (!chapter) return undefined
  return { story, chapter }
}

/** Where the reader left off, keyed by story slug. */
export const CONTINUE_READING: { slug: string; chapter: number; percent: number }[] = [
  { slug: 'the-salt-between-us', chapter: 3, percent: 62 },
  { slug: 'ashen-crown', chapter: 2, percent: 18 },
  { slug: 'the-quiet-wolf', chapter: 5, percent: 91 },
  { slug: 'midnight-frequency', chapter: 1, percent: 7 },
]

export const READING_LISTS = [
  {
    name: 'Reread until it hurts',
    slugs: ['the-salt-between-us', 'bitter-orange', 'paper-boyfriends'],
  },
  {
    name: 'Finish before the weekend',
    slugs: ['ashen-crown', 'vault-of-small-gods'],
  },
  {
    name: 'Rainy day, curtains shut',
    slugs: ['nine-lives-of-rue', 'the-quiet-wolf', 'midnight-frequency', 'bitter-orange'],
  },
]

export const MY_DRAFTS = [
  {
    title: 'The Understudy',
    genre: 'Contemporary' as Genre,
    chapters: 6,
    published: 4,
    words: 18_240,
    reads: 12_408,
    votes: 1_902,
    status: 'ongoing' as const,
    updated: 'Edited 20 minutes ago',
    progress: 68,
  },
  {
    title: 'Hollow Season',
    genre: 'Fantasy' as Genre,
    chapters: 2,
    published: 0,
    words: 4_110,
    reads: 0,
    votes: 0,
    status: 'ongoing' as const,
    updated: 'Edited 3 days ago',
    progress: 22,
  },
]

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, '')}K`
  return String(n)
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function totalWords(story: Story): number {
  return story.chapters.reduce((sum, c) => sum + c.words, 0)
}
