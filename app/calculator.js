// Calculator logic, kept separate from the page so it can be tested in Node.
const MAX_DIGITS = 12;

const OPERATIONS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};

// fresh: the next digit starts a new number instead of extending the display.
function initialState() {
  return { display: '0', stored: null, op: null, fresh: true };
}

function compute(state) {
  const result = OPERATIONS[state.op](state.stored, Number(state.display));
  // Rounding hides floating-point noise such as 0.1 + 0.2 = 0.30000000000000004.
  return Number.isFinite(result) ? String(Number(result.toPrecision(MAX_DIGITS))) : 'Error';
}

// Takes the current state and a key, and returns the next state.
function press(state, key) {
  if (key === 'C') return initialState();

  if (/^[0-9]$/.test(key)) {
    if (state.display === 'Error') state = initialState();
    if (state.fresh || state.display === '0') {
      return { ...state, display: key, fresh: false };
    }
    if (state.display.replace('.', '').length >= MAX_DIGITS) return state;
    return { ...state, display: state.display + key };
  }

  if (key === '.') {
    if (state.display === 'Error') state = initialState();
    if (state.fresh) return { ...state, display: '0.', fresh: false };
    return state.display.includes('.') ? state : { ...state, display: state.display + '.' };
  }

  if (state.display === 'Error') return state;

  if (key === 'Backspace') {
    return state.fresh ? state : { ...state, display: state.display.slice(0, -1) || '0' };
  }

  if (key === '=') {
    return state.op ? { ...initialState(), display: compute(state) } : { ...state, fresh: true };
  }

  if (Object.hasOwn(OPERATIONS, key)) {
    const display = state.op && !state.fresh ? compute(state) : state.display;
    if (display === 'Error') return { ...initialState(), display };
    return { display, stored: Number(display), op: key, fresh: true };
  }

  return state;
}

if (typeof module !== 'undefined') module.exports = { initialState, press };
