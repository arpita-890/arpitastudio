// One public inbox for general contact and privacy requests.
export const CONTACT_EMAIL = 'arpitastudio.help@gmail.com';
export const PRIVACY_EMAIL = CONTACT_EMAIL;

export const SITE_URL = 'https://arpitastudio.com';
export const DEVELOPER_NAME = 'Arpita Studio';

export interface Game {
  slug: string;
  name: string;
  kind: string;
  /** Short pitch, shown on the home page card. */
  description: string;
  /** <title> of the app page. Keep it under ~60 characters. */
  seoTitle: string;
  /** Meta description of the app page. Keep it under ~155 characters. */
  seoDescription: string;
  /** Longer copy for the app page, one paragraph per entry. */
  about: string[];
  features: { title: string; text: string }[];
  genre: string;
  icon: string;
  tags: string[];
  packageId: string;
  /** Card background colour */
  bg: string;
}

export const GAMES: Game[] = [
  {
    slug: 'mind-twist',
    name: 'Mind Twist',
    kind: 'Brain teaser · Puzzle',
    description:
      'Every level hides a trick. The obvious answer is almost never right! Tap, drag, shake and think outside the box.',
    seoTitle: 'Mind Twist: Tricky Brain Teaser Puzzle Game for Android',
    seoDescription:
      'Mind Twist is a free brain teaser puzzle game for Android. Every level hides a trick: tap, drag and shake your way past 12+ puzzle types and a daily puzzle.',
    about: [
      'Mind Twist is a brain teaser where the obvious answer is almost never the right one. Each level hides a trick, and finding it means tapping, dragging, tilting, shaking, and thinking outside the box.',
      'Play a new daily puzzle, challenge your friends to beat your solutions, and open chests full of rewards as you go. Short levels make it perfect for a quick break, and the twists keep you guessing for hours.',
    ],
    features: [
      { title: '12+ puzzle types', text: 'Logic, wordplay, hidden objects, physics tricks and more, so no two levels feel the same.' },
      { title: 'Daily puzzle', text: 'A fresh brain teaser every day to keep your streak going.' },
      { title: 'Friend challenges', text: 'Send a level to a friend and see who cracks it first.' },
      { title: 'Chests and rewards', text: 'Earn chests as you play and unlock hints and goodies.' },
    ],
    genre: 'Puzzle',
    icon: '/assets/mind-twist.png',
    tags: ['🧩 12+ puzzle types', '📅 Daily puzzle', '⚔️ Friend challenges', '🎁 Chests'],
    packageId: 'com.arpitamalik.mindtwist',
    bg: '#d9ceff',
  },
  {
    slug: 'zigzag-zoom',
    name: 'ZigZag Zoom',
    kind: 'Endless runner · Arcade',
    description:
      'A crazy desi runner! Zigzag through bazaars, monkey jungles and neon cities as Chai Wala, Dancing Aunty or Samosa Astronaut.',
    seoTitle: 'ZigZag Zoom: Funny Desi Endless Runner Game for Android',
    seoDescription:
      'ZigZag Zoom is a free desi endless runner for Android. Zigzag through bazaars, monkey jungles and neon cities as Chai Wala, Dancing Aunty or Samosa Astronaut.',
    about: [
      'ZigZag Zoom is a crazy desi endless runner. Tap to zigzag through busy bazaars, monkey-filled jungles and glowing neon cities without falling off the path.',
      'Run as Chai Wala, Dancing Aunty, Samosa Astronaut and more funny characters. Grab power-ups, spin the lucky wheel and collect daily rewards to unlock new runners and beat your high score.',
    ],
    features: [
      { title: 'Funny runners', text: 'Unlock Chai Wala, Dancing Aunty, Samosa Astronaut and other desi heroes.' },
      { title: 'Lucky spin', text: 'Spin the wheel for coins, power-ups and surprises.' },
      { title: 'Daily rewards', text: 'Come back every day for bigger and better rewards.' },
      { title: 'Power-ups', text: 'Shields, magnets and boosts help you go further than ever.' },
    ],
    genre: 'Arcade',
    icon: '/assets/zigzag-zoom.png',
    tags: ['🏃 Funny runners', '🎡 Lucky spin', '🎁 Daily rewards', '🛡️ Power-ups'],
    packageId: 'com.arpitamalik.zigzagzoom',
    bg: '#ffd0b5',
  },
  {
    slug: 'munchy-monsters',
    name: 'Munchy Monsters',
    kind: 'Match-3 · Puzzle',
    description:
      'Hungry monsters want snacks! Swap and match tasty treats, set off sweet combos and feed the monsters to clear every level.',
    seoTitle: 'Munchy Monsters: Match-3 Monster Puzzle Game for Android',
    seoDescription:
      'Munchy Monsters is a free match-3 puzzle game for Android. Swap and match tasty treats, trigger combos and boosters, and feed hungry monsters to beat levels.',
    about: [
      'Munchy Monsters is a match-3 puzzle game full of hungry monsters. Swap neighbouring treats to line up three or more of a kind, and watch the monsters gobble them up.',
      'Plan your moves to set off big combos and special pieces, use boosters when a level gets tricky, and work your way through a growing map of colourful, snack-packed levels.',
    ],
    features: [
      { title: 'Match-3 levels', text: 'Swap and match treats to complete goals in a growing map of puzzles.' },
      { title: 'Sweet combos', text: 'Match four or five in a row to make special pieces that clear whole rows and colours.' },
      { title: 'Boosters', text: 'Handy boosters help you past the trickiest levels.' },
      { title: 'Hungry monsters', text: 'Cute, greedy monsters cheer you on and munch every match you make.' },
    ],
    genre: 'Puzzle',
    icon: '/assets/munchy-monsters.png',
    tags: ['🍬 Match-3 puzzles', '💥 Sweet combos', '🚀 Boosters', '👾 Hungry monsters'],
    packageId: 'com.arpitamalik.munchymonsters',
    bg: '#c6f0c2',
  },
];

export const playUrl = (game: Game) => `https://play.google.com/store/apps/details?id=${game.packageId}`;
