const EmailService = require('./emailService');
const isValidEmail = require('./emailValidator');

jest.mock('./emailValidator'); // замокаємо функцію

test('sendEmail calls isValidEmail', () => {
  const service = new EmailService();
  isValidEmail.mockReturnValue(true);

  const result = service.sendEmail('test@example.com', 'Hello');
  expect(isValidEmail).toHaveBeenCalledWith('test@example.com');
  expect(result).toBe('Email sent to test@example.com');
});

test('sendEmail throws error for invalid email', () => {
  const service = new EmailService();
  isValidEmail.mockReturnValue(false);

  expect(() => service.sendEmail('bad-email', 'Hi')).toThrow('Invalid email');
});
