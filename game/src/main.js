// Word Alchemy: game flow. Ten rounds; each round shows six word blocks, exactly
// two of which fuse into a real compound word. Fuse them in the furnace to score.
import {
  ROUND_SECONDS,
  ROUNDS_TOTAL,
  WRONG_PICK_PENALTY,
  buildRound,
  fusePoints,
  newGame,
} from './alchemy.js';
import { findCompound } from './words.js';
import { bindInput } from './input.js';
import {
  announce,
  renderBlocks,
  renderChain,
  renderEnd,
  renderFurnace,
  renderHud,
  setFeedback,
  showNextButton,
  showScreen,
} from './render.js';

const state = {
  screen: 'start',
  game: newGame(),
  selected: [],
  secondsLeft: ROUND_SECONDS,
  roundOver: false,
  timerId: null,
  deadline: 0,
};

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.deadline = Date.now() + ROUND_SECONDS * 1000;
  state.secondsLeft = ROUND_SECONDS;
  state.timerId = setInterval(() => {
    state.secondsLeft = Math.max(0, (state.deadline - Date.now()) / 1000);
    renderHud(state.game, state.secondsLeft);
    if (state.secondsLeft <= 0) {
      stopTimer();
      onTimeout();
    }
  }, 100);
}

function drawPlayScreen() {
  showScreen('play');
  renderHud(state.game, state.secondsLeft);
  renderBlocks(state.game.current, state.selected, state.roundOver);
  renderFurnace(state.game.current, state.selected);
  renderChain(state.game);
}

function startRound() {
  state.game.current = buildRound(state.game.usedWords);
  state.selected = [];
  state.roundOver = false;
  setFeedback('', '');
  showNextButton(false);
  drawPlayScreen();
  startTimer();
}

function startGame() {
  stopTimer();
  state.game = newGame();
  state.screen = 'play';
  startRound();
  announce('Word Alchemy started. Pick two blocks that fuse into a real word.');
}

function endGame() {
  stopTimer();
  state.screen = 'end';
  showScreen('end');
  renderEnd(state.game);
  announce(`Game over. Final score ${state.game.score}.`);
}

function onSelectBlock(index) {
  if (state.screen !== 'play' || state.roundOver) return;
  const blocks = state.game.current.blocks;
  if (index < 0 || index >= blocks.length) return;
  const at = state.selected.indexOf(index);
  if (at >= 0) {
    state.selected.splice(at, 1);
  } else if (state.selected.length < 2) {
    state.selected.push(index);
  } else {
    state.selected = [state.selected[1], index];
  }
  renderBlocks(state.game.current, state.selected, state.roundOver);
  renderFurnace(state.game.current, state.selected);
}

function onFuse() {
  // Enter on the start or end screen (re)starts the game; in play it fuses.
  if (state.screen === 'start' || state.screen === 'end') {
    startGame();
    return;
  }
  if (state.screen !== 'play' || state.roundOver || state.selected.length !== 2) return;
  const [i, j] = state.selected;
  const a = state.game.current.blocks[i];
  const b = state.game.current.blocks[j];
  const compound = findCompound(a, b);
  if (compound) {
    const points = fusePoints(state.game.streak, state.secondsLeft);
    state.game.score += points;
    state.game.streak += 1;
    state.game.longestStreak = Math.max(state.game.longestStreak, state.game.streak);
    state.game.correct += 1;
    state.game.fused.push(compound);
    state.game.usedWords.add(compound.word);
    if (!state.game.bestWord || compound.word.length > state.game.bestWord.word.length) {
      state.game.bestWord = compound;
    }
    state.roundOver = true;
    stopTimer();
    state.selected = [];
    drawPlayScreen();
    setFeedback(
      'good',
      `✨ ${compound.word}! ${compound.meaning} &nbsp;+${points}<span class="meaning">${a} + ${b} = a real word — pure gold!</span>`,
    );
    announce(`${compound.word}, ${compound.meaning}. Plus ${points} points.`);
    showNextButton(true);
    document.getElementById('btn-next').textContent =
      state.game.round >= ROUNDS_TOTAL ? 'SEE RESULTS →  (R)' : 'NEXT ROUND →  (R)';
  } else {
    state.game.score = Math.max(0, state.game.score - WRONG_PICK_PENALTY);
    state.game.streak = 0;
    setFeedback(
      'bad',
      `💨 Smoke! ${a} + ${b} is not a word. −${WRONG_PICK_PENALTY} · Try again!`,
    );
    announce(`Smoke. ${a} plus ${b} is not a word. Minus ${WRONG_PICK_PENALTY}.`);
    state.selected = [];
    renderBlocks(state.game.current, state.selected, state.roundOver);
    renderFurnace(state.game.current, state.selected);
    renderHud(state.game, state.secondsLeft);
  }
}

function onTimeout() {
  if (state.roundOver) return;
  state.roundOver = true;
  state.game.streak = 0;
  const target = state.game.current.target;
  state.selected = [];
  drawPlayScreen();
  setFeedback(
    'bad',
    `⏰ Time's up! The fusion was <b>${target.word}</b> ${target.meaning} (${target.parts.join(' + ')})`,
  );
  announce(`Time is up. The word was ${target.word}.`);
  showNextButton(true);
  document.getElementById('btn-next').textContent =
    state.game.round >= ROUNDS_TOTAL ? 'SEE RESULTS →  (R)' : 'NEXT ROUND →  (R)';
}

function onNext() {
  if (state.screen !== 'play' || !state.roundOver) return;
  if (state.game.round >= ROUNDS_TOTAL) {
    endGame();
    return;
  }
  state.game.round += 1;
  startRound();
}

// ---- Screenshot staging: ?shot=start|play|end puts the real game into a fixed,
// deterministic scene so the screenshots are real renders of real states. ----
function stageShot(name) {
  if (name === 'play') {
    state.game = newGame();
    state.game.round = 3;
    state.game.score = 42;
    state.game.streak = 3;
    state.game.longestStreak = 3;
    state.game.correct = 2;
    state.game.fused = [
      { parts: ['SUN', 'FLOWER'], word: 'SUNFLOWER', meaning: '向日葵' },
      { parts: ['RAIN', 'BOW'], word: 'RAINBOW', meaning: '彩虹' },
    ];
    state.game.current = {
      blocks: ['SUN', 'BUTTER', 'FLY', 'COAT', 'BALL', 'FISH'],
      target: { parts: ['BUTTER', 'FLY'], word: 'BUTTERFLY', meaning: '蝴蝶' },
      answer: [1, 2],
    };
    state.selected = [1, 2];
    state.secondsLeft = 18;
    state.roundOver = false;
    state.screen = 'play';
    drawPlayScreen();
    setFeedback('', 'Two blocks in the furnace — press FUSE! 🔥');
    return;
  }
  if (name === 'end') {
    state.game = newGame();
    state.game.score = 128;
    state.game.correct = 7;
    state.game.longestStreak = 4;
    state.game.fused = [
      { parts: ['BUTTER', 'FLY'], word: 'BUTTERFLY', meaning: '蝴蝶' },
      { parts: ['SUN', 'FLOWER'], word: 'SUNFLOWER', meaning: '向日葵' },
      { parts: ['RAIN', 'BOW'], word: 'RAINBOW', meaning: '彩虹' },
      { parts: ['FIRE', 'WORK'], word: 'FIREWORK', meaning: '烟花' },
      { parts: ['MOON', 'LIGHT'], word: 'MOONLIGHT', meaning: '月光' },
      { parts: ['SNOW', 'MAN'], word: 'SNOWMAN', meaning: '雪人' },
      { parts: ['KEY', 'BOARD'], word: 'KEYBOARD', meaning: '键盘' },
    ];
    state.game.bestWord = state.game.fused[1];
    state.screen = 'end';
    showScreen('end');
    renderEnd(state.game);
    return;
  }
  // 'start' or anything else: the plain start screen.
  state.screen = 'start';
  showScreen('start');
}

bindInput({
  onStart: startGame,
  onSelectBlock,
  onFuse,
  onNext,
});

stageShot(new URLSearchParams(window.location.search).get('shot') ?? 'start');
