// Word Forge — the game itself: a rack of roots, a forge, and the rules that score it.
// A round lasts 120 seconds. Pick two roots, forge them: a real compound word scores,
// joins the rack as a new root (so it can be forged again), and completing a whole
// word family pays a set bonus. A miss breaks the chain and cools the streak.
import { COMPOUNDS, findCompound, partnersOf, familyWords } from './words.js';

export const ROUND_SECONDS = 120;
export const HINTS_PER_ROUND = 3;
export const HINT_COST = 25;
export const SET_BONUS = 150;
export const RACK_SIZE = 8;

/** Tiny seeded random, so a round (and a screenshot) always deals the same rack. */
export function mulberry32(seed) {
  let value = seed >>> 0;
  return function next() {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, random) {
  const out = [...list];
  for (let index = out.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [out[index], out[other]] = [out[other], out[index]];
  }
  return out;
}

/** How many forgeable pairs a rack holds (each pair counted once). */
function pairCount(rack) {
  let count = 0;
  for (let i = 0; i < rack.length; i += 1) {
    for (let j = i + 1; j < rack.length; j += 1) {
      if (findCompound(rack[i], rack[j])) count += 1;
    }
  }
  return count;
}

/** Deal a rack with plenty to forge: the draw with the most pairs wins. */
export function dealRack(seed, round) {
  const roots = [...new Set(COMPOUNDS.flatMap((entry) => [entry.a, entry.b]))];
  const random = mulberry32(seed * 31 + round * 977);
  let best = null;
  let bestPairs = -1;
  for (let attempt = 0; attempt < 240; attempt += 1) {
    const rack = shuffle(roots, random).slice(0, RACK_SIZE);
    const pairs = pairCount(rack);
    const hasSun = round === 1 && rack.includes('SUN') && rack.includes('LIGHT') ? 2 : 0;
    if (pairs + hasSun > bestPairs) {
      best = rack;
      bestPairs = pairs + hasSun;
      if (bestPairs >= 9) break;
    }
  }
  return best;
}

/** The smith's title for a final score. */
export function smithTitle(score) {
  if (score >= 1500) return 'Grand Wordsmith';
  if (score >= 900) return 'Master Smith';
  if (score >= 400) return 'Journeyman Smith';
  return 'Apprentice Smith';
}

export function createForgeGame(seed) {
  const state = {
    seed,
    round: 1,
    phase: 'title', // title | play | over
    rack: dealRack(seed, 1),
    selected: [],
    forged: [], // compound entries, in the order they were forged
    forgedWords: new Set(),
    setsDone: [],
    score: 0,
    streak: 0,
    bestChain: 0,
    chain: 0,
    hintsLeft: HINTS_PER_ROUND,
    secondsLeft: ROUND_SECONDS,
    message: null, // { kind: 'info' | 'good' | 'bad' | 'set', text }
    lastForge: null,
    roundsPlayed: 0,
  };

  function say(kind, text) {
    state.message = { kind, text };
  }

  function startRound(round) {
    state.round = round;
    state.rack = dealRack(state.seed, round);
    state.selected = [];
    state.secondsLeft = ROUND_SECONDS;
    state.hintsLeft = HINTS_PER_ROUND;
    state.streak = 0;
    state.chain = 0;
    state.lastForge = null;
    state.phase = 'play';
    say('info', `Round ${round} — forge as many words as you can in ${ROUND_SECONDS} seconds!`);
  }

  function startGame() {
    state.score = 0;
    state.forged = [];
    state.forgedWords = new Set();
    state.setsDone = [];
    state.bestChain = 0;
    state.roundsPlayed = 0;
    startRound(1);
  }

  function toggleRoot(root) {
    if (state.phase !== 'play') return;
    if (!state.rack.includes(root)) return;
    const at = state.selected.indexOf(root);
    if (at >= 0) state.selected.splice(at, 1);
    else if (state.selected.length < 2) state.selected.push(root);
    else state.selected = [state.selected[1], root];
  }

  function forgeSelected() {
    if (state.phase !== 'play' || state.selected.length !== 2) return null;
    const [first, second] = state.selected;
    const hit = findCompound(first, second);
    state.selected = [];
    if (!hit) {
      state.streak = 0;
      state.chain = 0;
      const partners = partnersOf(first, state.rack).length + partnersOf(second, state.rack).length;
      say(
        'bad',
        partners > 0
          ? `${first} + ${second} is not a word — but one of them fuses with something on the rack…`
          : `${first} + ${second} is not a word. Try another pair.`,
      );
      return null;
    }
    if (state.forgedWords.has(hit.word)) {
      say('info', `${hit.word} is already forged — find a new one!`);
      return null;
    }
    state.forgedWords.add(hit.word);
    state.forged.push(hit);
    state.streak += 1;
    state.chain += 1;
    state.bestChain = Math.max(state.bestChain, state.chain);
    const hot = state.streak >= 3;
    const points = hit.word.length * 10 * (hot ? 2 : 1);
    state.score += points;
    state.lastForge = hit;
    // The forged word joins the rack as a new root: chains are born here.
    if (!state.rack.includes(hit.word) && state.rack.length < 12) state.rack.push(hit.word);
    // A whole family forged: the set bonus.
    const family = familyWords(hit.family);
    const done = family.every((entry) => state.forgedWords.has(entry.word));
    if (done && !state.setsDone.includes(hit.family)) {
      state.setsDone.push(hit.family);
      state.score += SET_BONUS;
      say('set', `SET COMPLETE — the whole ${hit.family} family! +${SET_BONUS} points.`);
    } else {
      say(
        'good',
        `${hit.word} — ${hit.def} (+${points}${hot ? ' · HOT STREAK ×2' : ''})`,
      );
    }
    return hit;
  }

  function hint() {
    if (state.phase !== 'play' || state.hintsLeft <= 0) return null;
    const open = COMPOUNDS.filter(
      (entry) =>
        !state.forgedWords.has(entry.word) &&
        state.rack.includes(entry.a) &&
        state.rack.includes(entry.b),
    );
    if (open.length === 0) {
      say('info', 'No hint left on this rack — forge what you have!');
      return null;
    }
    const pick = open[Math.floor(Math.random() * open.length)];
    state.hintsLeft -= 1;
    state.score = Math.max(0, state.score - HINT_COST);
    say('info', `Hint: try ${pick.a} + ${pick.b}… (−${HINT_COST} points, ${state.hintsLeft} hints left)`);
    return pick;
  }

  function tick(seconds) {
    if (state.phase !== 'play') return;
    state.secondsLeft = Math.max(0, state.secondsLeft - seconds);
    if (state.secondsLeft <= 0) endRound();
  }

  function endRound() {
    state.phase = 'over';
    state.roundsPlayed = state.round;
    say('info', `Time! Round ${state.round} ends with ${state.score} points.`);
  }

  function nextRound() {
    if (state.round >= 3) return false;
    startRound(state.round + 1);
    return true;
  }

  function remainingPairs() {
    let count = 0;
    for (let i = 0; i < state.rack.length; i += 1) {
      for (let j = i + 1; j < state.rack.length; j += 1) {
        const hit = findCompound(state.rack[i], state.rack[j]);
        if (hit && !state.forgedWords.has(hit.word)) count += 1;
      }
    }
    return count;
  }

  return {
    state,
    startGame,
    startRound,
    toggleRoot,
    forgeSelected,
    hint,
    tick,
    endRound,
    nextRound,
    remainingPairs,
    say,
  };
}
