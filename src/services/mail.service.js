const transporter = require("../config/mail.config");

const sendMail = async (to, message) => {
  await transporter.sendMail({
    from: "Task Reminder <no-reply@reminder.com>",
    to,
    subject: "Task Reminder",
    text: message
  });
};

module.exports = { sendMail };
