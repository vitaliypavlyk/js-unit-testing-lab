const Calculator = require('./calculator');
const calc = new Calculator();

// --- ADD ---
test('add: 2 + 3 = 5', () => {
  const result = calc.add(2, 3);
  console.log('add(2,3) =', result);
  expect(result).toBe(5);
});

test('add: -1 + 1 = 0', () => {
  const result = calc.add(-1, 1);
  console.log('add(-1,1) =', result);
  expect(result).toBe(0);
});

// --- DIVIDE ---
test('divide: 6 / 3 = 2', () => {
  const result = calc.divide(6, 3);
  console.log('divide(6,3) =', result);
  expect(result).toBe(2);
});

test('divide: 5 / 2 = 2.5', () => {
  const result = calc.divide(5, 2);
  console.log('divide(5,2) =', result);
  expect(result).toBe(2.5);
});

test('divide by zero throws error', () => {
  expect(() => calc.divide(5, 0)).toThrow("Cannot divide by zero");
});

// --- SUBTRACT ---
test('subtract: 5 - 3 = 2', () => {
  const result = calc.subtract(5, 3);
  console.log('subtract(5,3) =', result);
  expect(result).toBe(2);
});

// --- MULTIPLY ---
test('multiply: 4 * 2 = 8', () => {
  const result = calc.multiply(4, 2);
  console.log('multiply(4,2) =', result);
  expect(result).toBe(8);
});
