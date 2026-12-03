const display = document.getElementById('display');
const KEY_ALIASES = { Enter: '=', Escape: 'C', c: 'C' };
let state = initialState();

function handle(key) {
  state = press(state, key);
  display.textContent = state.display;
}

document.querySelector('.keys').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) handle(button.dataset.key);
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = KEY_ALIASES[event.key] || event.key;
  if (!document.querySelector(`button[data-key="${CSS.escape(key)}"]`)) return;
  event.preventDefault();
  handle(key);
});
