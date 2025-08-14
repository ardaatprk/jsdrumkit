function queryAll(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

const activeTimers = new WeakMap();

function playPad(button) {
  if (!button) return;

  const url = button.dataset.sound;
  if (!url) return;

  button.classList.add('active');


  const existing = activeTimers.get(button);
  if (existing) window.clearTimeout(existing);
  const timeoutId = window.setTimeout(() => {
    button.classList.remove('active');
    activeTimers.delete(button);
  }, 500);
  activeTimers.set(button, timeoutId);

  const audio = new Audio(url);
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function setupClicks() {
  queryAll('.drum-pad').forEach((button) => {
    button.addEventListener('click', () => playPad(button));
  });
}

function setupKeyboard() {
  window.addEventListener('keydown', (event) => {
    const key = (event.key || '').toUpperCase();
    if (!/^[A-Z]$/.test(key)) return;
    const button = document.querySelector(`.drum-pad[data-key="${key}"]`);
    if (button) {
      playPad(button);
      button.focus({ preventScroll: true });
    }
  });
}

function init() {
  setupClicks();
  setupKeyboard();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}


