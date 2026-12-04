// Controls for Word Alchemy: mouse clicks and the keyboard.
// Keys: 1–6 pick a block, Enter fuses the two in the furnace, R goes to the
// next round. The buttons do the same things for the mouse.
export function bindInput(handlers) {
  document.getElementById('btn-start').addEventListener('click', handlers.onStart);
  document.getElementById('btn-again').addEventListener('click', handlers.onStart);
  document.getElementById('btn-next').addEventListener('click', handlers.onNext);
  document.getElementById('btn-fuse').addEventListener('click', handlers.onFuse);

  // Clicks on the blocks: one listener on the grid, each block carries its index.
  document.getElementById('blocks').addEventListener('click', (event) => {
    const block = event.target.closest('.block');
    if (!block || block.classList.contains('used')) return;
    handlers.onSelectBlock(Number(block.dataset.index));
  });

  document.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key;
    if (key >= '1' && key <= '6') {
      handlers.onSelectBlock(Number(key) - 1);
      return;
    }
    if (key === 'Enter') {
      handlers.onFuse();
      return;
    }
    if (key === 'r' || key === 'R') {
      handlers.onNext();
    }
  });
}
