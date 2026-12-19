// Each app's own privacy policy, by game slug. When you add a game, write its
// <Name>Policy.astro and <slug>.ts here, add it below, and add
// src/pages/<slug>/privacy-policy.astro.
import MindTwistPolicy from './MindTwistPolicy.astro';
import { meta as mindTwist } from './mind-twist';
import ZigZagZoomPolicy from './ZigZagZoomPolicy.astro';
import { meta as zigZagZoom } from './zigzag-zoom';
import MunchyMonstersPolicy from './MunchyMonstersPolicy.astro';
import { meta as munchyMonsters } from './munchy-monsters';
import DiceRoguelikePolicy from './DiceRoguelikePolicy.astro';
import { meta as diceRoguelike } from './dice-roguelike';
import ShabdStrikePolicy from './ShabdStrikePolicy.astro';
import { meta as shabdStrike } from './shabd-strike';
import type { PolicyMeta } from './types';

export const POLICIES: Record<string, PolicyMeta & { Body: any }> = {
  'mind-twist': { ...mindTwist, Body: MindTwistPolicy },
  'zigzag-zoom': { ...zigZagZoom, Body: ZigZagZoomPolicy },
  'munchy-monsters': { ...munchyMonsters, Body: MunchyMonstersPolicy },
  'dice-roguelike': { ...diceRoguelike, Body: DiceRoguelikePolicy },
  'shabd-strike': { ...shabdStrike, Body: ShabdStrikePolicy },
};
