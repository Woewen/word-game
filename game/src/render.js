// The view for Word Alchemy: plain DOM, no canvas, so the words stay crisp in
// screenshots. Every screen already exists in index.html; this module only
// shows one at a time and fills in its values.
import { ROUND_SECONDS, ROUNDS_TOTAL } from './alchemy.js';

const $ = (id) => document.getElementById(id);
const screens = {
  start: $('screen-start'),
  play: $('screen-play'),
  end: $('screen-end'),
};

/** Show one screen and hide the others. */
export function showScreen(name) {
  for (const [key, el] of Object.entries(screens)) {
    el.classList.toggle('active', key === name);
  }
}

/** Draw the HUD (round, score, streak, timer) for the play screen. */
export function renderHud(game, secondsLeft) {
  $('hud-round').textContent = `${game.round} / ${ROUNDS_TOTAL}`;
  $('hud-score').textContent = String(game.score);
  $('hud-streak').textContent = String(game.streak);
  $('hud-time').textContent = `${Math.max(0, Math.ceil(secondsLeft))}s`;
  const fill = $('timerfill');
  fill.style.width = `${Math.max(0, Math.min(100, (secondsLeft / ROUND_SECONDS) * 100))}%`;
  $('timerbar').classList.toggle('low', secondsLeft <= 10);
}

/** Draw the six word blocks for the current round. */
export function renderBlocks(round, selected, locked) {
  const wrap = $('blocks');
  wrap.innerHTML = '';
  round.blocks.forEach((part, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'block';
    btn.dataset.index = String(index);
    if (selected.includes(index)) btn.classList.add('selected');
    if (locked) btn.classList.add('used');
    const key = document.createElement('span');
    key.className = 'key';
    key.textContent = String(index + 1);
    btn.appendChild(key);
    btn.appendChild(document.createTextNode(part));
    wrap.appendChild(btn);
  });
}

/** Show the two selected parts in the furnace slots; enable FUSE when both are in. */
export function renderFurnace(round, selected) {
  const a = $('slot-a');
  const b = $('slot-b');
  const show = (el, index) => {
    if (index === undefined || index === null) {
      el.textContent = 'drop a block…';
      el.classList.add('empty');
    } else {
      el.textContent = round.blocks[index];
      el.classList.remove('empty');
    }
  };
  show(a, selected[0]);
  show(b, selected[1]);
  const fuse = $('btn-fuse');
  fuse.disabled = selected.length !== 2;
  fuse.classList.toggle('ready', selected.length === 2);
}

/** The feedback line under the furnace: 'good' (gold) or 'bad' (red). Empty clears it. */
export function setFeedback(kind, html) {
  const el = $('feedback');
  el.className = `feedback${kind ? ` ${kind}` : ''}`;
  el.innerHTML = html;
}

/** The chain of words already fused this game. */
export function renderChain(game) {
  const el = $('chain');
  if (game.fused.length === 0) {
    el.innerHTML = 'Fused words will shine here ✨';
    return;
  }
  el.innerHTML = `FUSED: <b>${game.fused.map((c) => c.word).join(' · ')}</b>`;
}

/** Show or hide the NEXT ROUND button. */
export function showNextButton(show) {
  $('btn-next').style.display = show ? '' : 'none';
}

/** Fill in the end screen from the finished game. */
export function renderEnd(game) {
  $('end-score').textContent = String(game.score);
  $('end-correct').innerHTML = `${game.correct}<small> / ${ROUNDS_TOTAL}</small>`;
  $('end-streak').textContent = String(game.longestStreak);
  $('end-best').textContent = game.bestWord ? `${game.bestWord.word} ${game.bestWord.meaning}` : '—';
  const chain = $('end-chain');
  chain.innerHTML =
    game.fused.length > 0
      ? `Your gold: <b>${game.fused.map((c) => `${c.word} ${c.meaning}`).join(' · ')}</b>`
      : 'No gold this time — the furnace is still warm. Try again!';
}

/** The screen-reader status line (read aloud, never shown). */
export function announce(text) {
  $('status').textContent = text;
}
