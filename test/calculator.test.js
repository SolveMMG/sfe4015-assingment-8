const test = require('node:test');
const assert = require('node:assert');
const { initialState, press } = require('../app/calculator.js');

const run = (keys) => keys.split(' ').reduce(press, initialState()).display;

const cases = {
  '1 2 + 3 =': '15',
  '9 - 1 2 =': '-3',
  '6 * 7 =': '42',
  '9 / 2 =': '4.5',
  '. 1 + . 2 =': '0.3',
  '2 + 3 * 4 =': '20', // evaluated left to right, like a pocket calculator
  '5 + - 2 =': '3', // the last operator pressed wins
  '2 + 3 = 7': '7',
  '2 + 3 = * 2 =': '10',
  '1 . . 5': '1.5',
  '1 2 Backspace': '1',
  '8 / 0 =': 'Error',
  '8 / 0 + 1': '1',
  '8 / 0 = 4 + 1 =': '5',
  '5 + 5 C': '0',
};

for (const [keys, expected] of Object.entries(cases)) {
  test(`${keys} -> ${expected}`, () => assert.strictEqual(run(keys), expected));
}
