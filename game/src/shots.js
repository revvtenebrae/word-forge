// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh game on a fixed rack, so the frame is what a short game
// really looks like and the same seed always gives the same frame.
import { createForgeGame } from './forge.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** The rack every screenshot is staged on: SUN, LIGHT, FLOWER, SEED, FIRE, WORK, SNOW, BALL. */
const SHOT_RACK = ['SUN', 'LIGHT', 'FLOWER', 'SEED', 'FIRE', 'WORK', 'SNOW', 'BALL'];

function forgePair(game, first, second) {
  game.toggleRoot(first);
  game.toggleRoot(second);
  return game.forgeSelected();
}

/**
 * Stage the named scene on a fresh game and return the screen to draw over it.
 * start: the title screen with its how-to-play panel.
 * play: mid-round, after forging SUNLIGHT, SUNFLOWER and the chained SUNFLOWERSEED,
 *   with FIRE + WORK already sitting in the forge, ready for the next strike.
 * end: the round-over screen after a full round of forging.
 */
export function stageShot(name, seed) {
  const game = createForgeGame(seed);
  if (name !== 'play' && name !== 'end') {
    return { game, screen: SCREEN_TITLE };
  }
  game.startGame();
  game.state.rack = [...SHOT_RACK];
  forgePair(game, 'SUN', 'LIGHT');
  forgePair(game, 'SUN', 'FLOWER');
  forgePair(game, 'SUNFLOWER', 'SEED');
  if (name === 'end') {
    forgePair(game, 'FIRE', 'WORK');
    forgePair(game, 'SNOW', 'BALL');
    // Run the clock out the honest way: the round ends when time does.
    game.tick(120);
    return { game, screen: SCREEN_OVER };
  }
  // Mid-round: most of the time still left, the next pair already in the forge.
  game.toggleRoot('FIRE');
  game.toggleRoot('WORK');
  game.tick(38);
  return { game, screen: SCREEN_PLAY };
}
