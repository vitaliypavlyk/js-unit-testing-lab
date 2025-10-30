const isValidEmail = require('./emailValidator');

test('valid email: test@example.com', () => {
  expect(isValidEmail('test@example.com')).toBe(true);
});

test('valid email: user.name@domain.co', () => {
  expect(isValidEmail('user.name@domain.co')).toBe(true);
});

test('invalid email: missing @', () => {
  expect(isValidEmail('bademail.com')).toBe(false);
});

test('invalid email: missing domain', () => {
  expect(isValidEmail('user@')).toBe(false);
});

test('invalid email: empty string', () => {
  expect(isValidEmail('')).toBe(false);
});
