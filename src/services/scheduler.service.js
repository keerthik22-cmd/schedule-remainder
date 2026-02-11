const cron = require("node-cron");
const { sendMail } = require("./mail.service");

const scheduleTask = (cronTime, task, email) => {
  cron.schedule(cronTime, async () => {
    console.log("Reminder Triggered:", task);

    if (email) {
      await sendMail(email, task);
      console.log("Email notification sent");
    }
  });
};

module.exports = { scheduleTask };
