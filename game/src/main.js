// Boot and the one loop: input is read as it arrives, the clock ticks once a second,
// and the renderer paints what is there. The game moves between three screens:
// title, play and round over.
//
// ?seed=N fixes the dealt racks. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { createForgeGame, ROUND_SECONDS } from './forge.js';
import { createRenderer } from './render.js';
import { createSound } from './sound.js';
import { stageShot, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const status = document.getElementById('status');
const sound = createSound();

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const { game, screen } = stageShot(name, seed);
  const renderer = createRenderer(game);
  let painted = 0;
  function paint() {
    renderer.draw(true);
    if (screen === SCREEN_OVER) renderer.drawEnd();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const game = createForgeGame(seed);
  const renderer = createRenderer(game);
  let lastTick = performance.now();

  function drawAll() {
    renderer.draw(sound.on);
    if (game.state.phase === 'over') renderer.drawEnd();
  }

  function startGame() {
    game.startGame();
    sound.forge();
    announce('Playing. Forge as many compound words as you can.');
    drawAll();
  }

  function endRound() {
    sound.set();
    announce(`Round over. Score ${game.state.score}.`);
    drawAll();
  }

  function tryForge() {
    const before = game.state.score;
    const hit = game.forgeSelected();
    if (hit) {
      if (game.state.message && game.state.message.kind === 'set') sound.set();
      else sound.forge();
      announce(`${hit.word}. ${hit.def}`);
    } else if (game.state.selected.length === 0 && game.state.message) {
      sound.clank();
      announce(game.state.message.text);
    }
    if (game.state.score !== before || hit) drawAll();
    else drawAll();
  }

  document.getElementById('start-btn').addEventListener('click', startGame);
  document.getElementById('forge-btn').addEventListener('click', tryForge);
  document.getElementById('hint-btn').addEventListener('click', () => {
    const pick = game.hint();
    if (pick) sound.click();
    drawAll();
  });
  document.getElementById('next-btn').addEventListener('click', () => {
    if (game.nextRound()) {
      sound.forge();
      announce(`Round ${game.state.round}.`);
    }
    drawAll();
  });
  document.getElementById('again-btn').addEventListener('click', startGame);

  document.addEventListener('keydown', (event) => {
    const { state } = game;
    if (event.key === 'm' || event.key === 'M') {
      sound.toggle();
      drawAll();
      return;
    }
    if (state.phase === 'title' && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      startGame();
      return;
    }
    if (state.phase === 'over' && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      if (state.round < 3) game.nextRound();
      else startGame();
      drawAll();
      return;
    }
    if (state.phase !== 'play') return;
    if (event.key === 'Enter') {
      tryForge();
    } else if (event.key === 'h' || event.key === 'H') {
      game.hint();
      drawAll();
    } else if (/^[1-9]$/.test(event.key)) {
      const root = state.rack[Number.parseInt(event.key, 10) - 1];
      if (root) {
        game.toggleRoot(root);
        sound.click();
        drawAll();
      }
    }
  });

  // Leaving the tab freezes the clock rather than letting time run out unseen.
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = performance.now();
    else if (hiddenAt) {
      lastTick = performance.now();
      hiddenAt = 0;
    }
  });

  function frame(now) {
    requestAnimationFrame(frame);
    const elapsed = (now - lastTick) / 1000;
    lastTick = now;
    if (game.state.phase === 'play') {
      const before = Math.ceil(game.state.secondsLeft);
      game.tick(elapsed);
      const after = Math.ceil(game.state.secondsLeft);
      if (game.state.phase === 'over') endRound();
      else if (after !== before) drawAll();
    }
  }

  announce('Word Forge. Press Space or click to start.');
  renderer.draw(true);
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
