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
  /** Phone screenshots (portrait), shown on the app page. Files go in public/assets/<slug>/. */
  screenshots?: { src: string; alt: string }[];
  genre: string;
  icon: string;
  tags: string[];
  packageId: string;
  /** Not on Google Play yet: shows "Coming soon to Google Play" instead of a store link. */
  comingSoon?: boolean;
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
    kind: 'Rope-cutting · Puzzle',
    description:
      'Cut. Drop. Feed! Swipe to cut the ropes, grab the stars and drop tasty treats to a hungry monster.',
    seoTitle: 'Munchy Monsters: Rope-Cutting Puzzle Game for Android',
    seoDescription:
      'Munchy Monsters is a free rope-cutting puzzle game for Android. Swipe to cut ropes, collect stars, dodge spikes and drop food to a hungry monster.',
    about: [
      'Munchy Monsters is a rope-cutting puzzle game with a very hungry monster. Tasty treats hang from ropes: swipe to cut them at the right moment and drop the food into its mouth.',
      'Collect up to three stars on the way down, float food in bubbles, bounce it off wafers and steer clear of spikes. There is no last level, so there is always another puzzle to solve.',
    ],
    features: [
      { title: 'Cut, drop, feed', text: 'Swipe across the ropes at the right moment to drop food to the monster.' },
      { title: 'Endless levels', text: 'There is no last level, and each one has up to three stars to collect.' },
      { title: 'Tricky obstacles', text: 'Bubbles, wafers, chocolate walls, launchers and spikes keep every drop interesting.' },
      { title: 'Hungry monsters', text: 'Earn coins by playing to unlock more monsters and dress them up with accessories.' },
    ],
    genre: 'Puzzle',
    icon: '/assets/munchy-monsters.png',
    tags: ['✂️ Rope-cutting puzzles', '⭐ Three stars per level', '♾️ Endless levels', '👾 Hungry monsters'],
    packageId: 'com.arpitamalik.munchymonsters',
    bg: '#c6f0c2',
  },
  {
    slug: 'dice-roguelike',
    name: 'Dice Roguelike',
    kind: 'Dice roguelike · Strategy',
    description:
      'Roll, hold and reroll your way into dice combos. Collect relics, shop between rounds and beat all 8 rounds to win the run.',
    seoTitle: 'Dice Roguelike: Dice Combo Roguelike Game for Android',
    seoDescription:
      'Dice Roguelike is a free dice roguelike for Android. Roll five dice into combos, collect relics, shop between rounds and beat 8 rounds and 2 bosses.',
    about: [
      'Dice Roguelike is a roguelike played with five dice. Each round has a score target. You get three rolls: tap the dice you want to hold, reroll the rest, then score the best combo you can make, from a Pair up to Five of a Kind.',
      'Clear a round to earn coins, plus a bonus for every roll you did not use, then spend them in the shop on relics, dice upgrades and stronger combos. A run is 8 rounds, with a random boss in rounds 4 and 8 that bends the rules. Beat round 8 to win.',
    ],
    features: [
      { title: 'Dice combos', text: 'Score Pairs, Straights, Full Houses and more. Each combo has its own chips and mult.' },
      { title: 'Hold and reroll', text: 'Three rolls a round: hold the dice you want to keep and reroll the rest.' },
      { title: 'Relics', text: 'Carry up to five relics, like the Chai Cup and Patang Kite, for extra chips, mult, rerolls and coins.' },
      { title: 'The shop', text: 'Between rounds, buy relics, upgrade your dice and level up your favourite combos.' },
    ],
    screenshots: [],
    genre: 'Strategy',
    icon: '/assets/dice-roguelike.png',
    tags: ['🎲 Dice combos', '🔒 Hold & reroll', '✨ Relics', '🛒 Shop', '🎯 8 rounds'],
    packageId: 'com.arpitastudio.diceroguelike',
    comingSoon: true,
    bg: '#ffe48a',
  },
  {
    slug: 'shabd-strike',
    name: 'Shabd Strike',
    kind: 'Typing shooter · Vocabulary',
    description:
      'Type the word, destroy the ship and remember it forever. Learn English words and their meanings in a neon typing shooter.',
    seoTitle: 'Shabd Strike: Learn English Typing Game for Android',
    seoDescription:
      'Shabd Strike is a free typing shooter for Android that builds your English vocabulary: 150 words with meanings, 10 themed levels, bosses and quizzes.',
    about: [
      'Shabd Strike is a typing shooter that builds your English vocabulary while you play. Every enemy carries a useful English word and its meaning. Type the word to blast the enemy, then type it again from memory.',
      'Play through 10 themed levels, from Everyday Power Words to Master Words, each with a quiz at the end. Words you mistype come back more often, so you practise what you need. It plays offline and needs no account.',
    ],
    features: [
      { title: 'Learn and recall', text: 'First read the word and its meaning. Later, see only the meaning and first letter, and type the whole word.' },
      { title: 'Your word book', text: 'Collect words and watch them grow from New to Learning, Known and Mastered.' },
      { title: 'Hear it', text: 'Listen to the pronunciation with the voice of your phone, and read an example sentence for each word.' },
      { title: 'Arcade action', text: 'Shields, zigzag ships, giant bosses and combos, plus an endless mode after level 10.' },
    ],
    screenshots: [],
    genre: 'Word',
    icon: '/assets/shabd-strike.png',
    tags: ['⌨️ Typing shooter', '📖 150 words', '🚀 10 levels', '🧠 Quizzes', '📴 Plays offline'],
    packageId: 'com.arpitastudio.shabdstrike',
    comingSoon: true,
    bg: '#b9c6ff',
  },
];

export const playUrl = (game: Game) => `https://play.google.com/store/apps/details?id=${game.packageId}`;
