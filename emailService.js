const isValidEmail = require('./emailValidator');

class EmailService {
  sendEmail(to, message) {
    if (!isValidEmail(to)) throw new Error("Invalid email");
    return `Email sent to ${to}`;
  }
}

module.exports = EmailService;
