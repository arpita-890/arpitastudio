// Replace these placeholders with real addresses before going live.
export const CONTACT_EMAIL = 'REPLACE_WITH_CONTACT_EMAIL';
export const PRIVACY_EMAIL = 'REPLACE_WITH_PRIVACY_EMAIL';

export const SITE_URL = 'https://arpitastudio.com';

export interface Game {
  slug: string;
  name: string;
  kind: string;
  description: string;
  icon: string;
  tags: string[];
  playUrl: string;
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
    icon: '/assets/mind-twist.png',
    tags: ['🧩 12+ puzzle types', '📅 Daily puzzle', '⚔️ Friend challenges', '🎁 Chests'],
    playUrl: 'https://play.google.com/store/apps/details?id=com.arpitamalik.mindtwist',
    bg: '#d9ceff',
  },
  {
    slug: 'zigzag-zoom',
    name: 'ZigZag Zoom',
    kind: 'Endless runner · Arcade',
    description:
      'A crazy desi runner! Zigzag through bazaars, monkey jungles and neon cities as Chai Wala, Dancing Aunty or Samosa Astronaut.',
    icon: '/assets/zigzag-zoom.png',
    tags: ['🏃 Funny runners', '🎡 Lucky spin', '🎁 Daily rewards', '🛡️ Power-ups'],
    playUrl: 'https://play.google.com/store/apps/details?id=com.arpitamalik.zigzagzoom',
    bg: '#ffd0b5',
  },
];
