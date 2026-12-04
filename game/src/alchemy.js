// The alchemy: fuse logic, scoring and round building for Word Alchemy.
import { ALL_PARTS, COMPOUNDS, findCompound } from './words.js';

export const ROUNDS_TOTAL = 10;
export const BLOCKS_PER_ROUND = 6;
export const ROUND_SECONDS = 30;
export const FUSE_BASE_POINTS = 10;
export const STREAK_BONUS_PER = 2;
export const WRONG_PICK_PENALTY = 5;

/**
 * All the real fusions among `parts`: every unordered pair that makes a compound
 * word. A fair round has exactly one entry in this list.
 */
export function findFusions(parts) {
  const found = [];
  for (let i = 0; i < parts.length; i += 1) {
    for (let j = i + 1; j < parts.length; j += 1) {
      const compound = findCompound(parts[i], parts[j]);
      if (compound) found.push({ indices: [i, j], compound });
    }
  }
  return found;
}

/** Shuffle a copy of an array (Fisher-Yates), using Math.random. */
export function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Build one round: pick a target compound word, take its two parts, add four
 * distractor parts drawn from other compounds, shuffle them, and keep trying
 * until exactly one pair on the board fuses. `usedWords` holds the words already
 * used this game so no compound word repeats.
 */
export function buildRound(usedWords) {
  const available = COMPOUNDS.filter((c) => !usedWords.has(c.word));
  const pool = available.length > 0 ? available : COMPOUNDS;
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const target = pool[Math.floor(Math.random() * pool.length)];
    const distractors = [];
    const candidates = shuffled(ALL_PARTS.filter((p) => !target.parts.includes(p)));
    for (const part of candidates) {
      if (distractors.length >= BLOCKS_PER_ROUND - 2) break;
      if (distractors.includes(part)) continue;
      distractors.push(part);
    }
    if (distractors.length < BLOCKS_PER_ROUND - 2) continue;
    const blocks = shuffled([...target.parts, ...distractors]);
    const fusions = findFusions(blocks);
    if (fusions.length === 1) {
      return { blocks, target, answer: fusions[0].indices };
    }
  }
  // Extremely unlikely fallback: the target's own parts with hand-picked safe
  // distractors that share no compound with anything shown.
  const target = pool[0];
  const safe = ['ZEBRA', 'PIANO', 'ROCKET', 'GUITAR'];
  const blocks = shuffled([...target.parts, ...safe]);
  return { blocks, target, answer: findFusions(blocks)[0]?.indices ?? [0, 1] };
}

/**
 * Score a correct fuse: 10 base points plus 2 per step of the current streak
 * (the streak before this fuse), plus 1 point per 5 whole seconds left on the
 * clock. A wrong pick costs 5 points and resets the streak; a timeout scores
 * nothing and resets the streak.
 */
export function fusePoints(streakBefore, secondsLeft) {
  return FUSE_BASE_POINTS + STREAK_BONUS_PER * streakBefore + Math.floor(secondsLeft / 5);
}

/** A fresh game state. */
export function newGame() {
  return {
    round: 1,
    score: 0,
    streak: 0,
    longestStreak: 0,
    correct: 0,
    fused: [],
    bestWord: null,
    usedWords: new Set(),
    current: null,
  };
}
