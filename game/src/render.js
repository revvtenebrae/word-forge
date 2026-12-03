// Word Forge — the painter: turns the forge's state into the page the player sees.
// Everything is DOM (no canvas), so every word stays crisp and readable in a screenshot.
import { FAMILIES, familyWords } from './words.js';
import { ROUND_SECONDS, SET_BONUS, smithTitle } from './forge.js';

const $ = (id) => document.getElementById(id);

function formatTime(seconds) {
  const whole = Math.ceil(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

export function createRenderer(game) {
  const els = {
    score: $('score'),
    round: $('round'),
    streak: $('streak'),
    time: $('time'),
    timefill: $('timefill'),
    rack: $('rack'),
    pairsLeft: $('pairs-left'),
    slot0: $('slot-0'),
    slot1: $('slot-1'),
    slotResult: $('slot-result'),
    forgeBtn: $('forge-btn'),
    hintBtn: $('hint-btn'),
    message: $('message'),
    lastForge: $('last-forge'),
    forgedList: $('forged-list'),
    forgedCount: $('forged-count'),
    sets: $('sets'),
    titleScreen: $('title-screen'),
    endScreen: $('end-screen'),
    endTitle: $('end-title'),
    endStats: $('end-stats'),
    endWords: $('end-words'),
    nextBtn: $('next-btn'),
    againBtn: $('again-btn'),
    soundState: $('sound-state'),
  };

  function drawRack() {
    const { state } = game;
    els.rack.innerHTML = '';
    state.rack.forEach((root, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile';
      tile.textContent = root;
      if (state.selected.includes(root)) tile.classList.add('selected');
      if (root.length > 7) tile.classList.add('long');
      tile.setAttribute('aria-label', `Root ${index + 1}: ${root}`);
      tile.addEventListener('click', () => game.toggleRoot(root));
      els.rack.appendChild(tile);
    });
    els.pairsLeft.textContent = `${game.remainingPairs()} forgeable pairs left on this rack`;
  }

  function drawSlots() {
    const { state } = game;
    els.slot0.textContent = state.selected[0] ?? '?';
    els.slot1.textContent = state.selected[1] ?? '?';
    els.slot0.classList.toggle('filled', Boolean(state.selected[0]));
    els.slot1.classList.toggle('filled', Boolean(state.selected[1]));
    els.slotResult.textContent = state.selected.length === 2 ? '?' : state.lastForge ? state.lastForge.word : '?';
    els.slotResult.classList.toggle('filled', state.selected.length !== 2 && Boolean(state.lastForge));
    els.forgeBtn.disabled = state.selected.length !== 2 || state.phase !== 'play';
    els.hintBtn.disabled = state.hintsLeft <= 0 || state.phase !== 'play';
    els.hintBtn.textContent = `HINT (−25) · ${state.hintsLeft} left`;
  }

  function drawMessage() {
    const { message } = game.state;
    els.message.className = message ? `message ${message.kind}` : 'message';
    els.message.textContent = message ? message.text : 'Pick two roots and forge them.';
  }

  function drawLastForge() {
    const hit = game.state.lastForge;
    if (!hit) {
      els.lastForge.innerHTML = '<p class="muted">Your last forged word and its meaning will appear here.</p>';
      return;
    }
    els.lastForge.innerHTML =
      `<p class="forged-word">${hit.word}</p>` +
      `<p class="forged-def">${hit.def}</p>` +
      `<p class="forged-parts">${hit.a} + ${hit.b} · ${hit.family} family</p>`;
  }

  function drawForged() {
    const { state } = game;
    els.forgedCount.textContent = `(${state.forged.length})`;
    els.forgedList.innerHTML = '';
    for (const entry of [...state.forged].reverse()) {
      const item = document.createElement('li');
      item.innerHTML = `<b>${entry.word}</b><span>${entry.a} + ${entry.b}</span>`;
      els.forgedList.appendChild(item);
    }
    if (state.forged.length === 0) {
      const item = document.createElement('li');
      item.className = 'muted';
      item.textContent = 'Nothing forged yet — the anvil is waiting.';
      els.forgedList.appendChild(item);
    }
  }

  function drawSets() {
    const { state } = game;
    els.sets.innerHTML = '';
    for (const family of FAMILIES) {
      const words = familyWords(family);
      const got = words.filter((entry) => state.forgedWords.has(entry.word)).length;
      if (got === 0 && !state.setsDone.includes(family)) continue;
      const chip = document.createElement('div');
      chip.className = 'set-chip' + (state.setsDone.includes(family) ? ' done' : '');
      chip.innerHTML =
        `<span class="set-name">${family}</span>` +
        `<span class="set-progress">${got}/${words.length}${state.setsDone.includes(family) ? ` · +${SET_BONUS}` : ''}</span>` +
        `<span class="set-bar"><i style="width:${Math.round((got / words.length) * 100)}%"></i></span>`;
      els.sets.appendChild(chip);
    }
    if (els.sets.children.length === 0) {
      els.sets.innerHTML = '<p class="muted">Forge a word to start a family set.</p>';
    }
  }

  function drawHud() {
    const { state } = game;
    els.score.textContent = String(state.score);
    els.round.textContent = `${state.round} / 3`;
    els.streak.textContent = state.streak >= 3 ? `${state.streak} ×2` : String(state.streak);
    els.streak.classList.toggle('hot', state.streak >= 3);
    els.time.textContent = formatTime(state.secondsLeft);
    els.timefill.style.width = `${(state.secondsLeft / ROUND_SECONDS) * 100}%`;
    els.timefill.classList.toggle('low', state.secondsLeft <= 20);
  }

  function drawEnd() {
    const { state } = game;
    els.endTitle.textContent = smithTitle(state.score);
    const rows = [
      ['Final score', String(state.score)],
      ['Words forged', String(state.forged.length)],
      ['Best chain', `${state.bestChain} in a row`],
      ['Families completed', state.setsDone.length === 0 ? 'none yet' : state.setsDone.join(', ')],
      ['Rounds played', String(state.roundsPlayed)],
    ];
    els.endStats.innerHTML = rows
      .map(([label, value]) => `<div class="stat"><span>${label}</span><b>${value}</b></div>`)
      .join('');
    els.endWords.innerHTML =
      state.forged.length === 0
        ? '<p class="muted">No words forged this game — the forge is still warm. Try again!</p>'
        : `<p>${state.forged.map((entry) => entry.word).join(' · ')}</p>`;
    els.nextBtn.textContent = state.round < 3 ? `NEXT ROUND (${state.round + 1} / 3)` : 'SEE FINAL SCORE';
    els.nextBtn.classList.toggle('hidden', state.round >= 3);
  }

  function draw(soundOn) {
    const { state } = game;
    drawHud();
    drawRack();
    drawSlots();
    drawMessage();
    drawLastForge();
    drawForged();
    drawSets();
    els.titleScreen.classList.toggle('hidden', state.phase !== 'title');
    els.endScreen.classList.toggle('hidden', state.phase !== 'over');
    els.soundState.textContent = `Sound: ${soundOn ? 'on' : 'off'}`;
  }

  return { draw, drawEnd, els };
}
