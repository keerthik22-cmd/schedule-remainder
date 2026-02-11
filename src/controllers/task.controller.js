const { scheduleTask } = require("../services/scheduler.service");

const createTask = (req, res) => {
  const { cronTime, task, email } = req.body;

  if (!cronTime || !task) {
    return res.status(400).json({
      message: "cronTime and task are required"
    });
  }

  scheduleTask(cronTime, task, email);

  res.status(201).json({
    message: "Task scheduled successfully"
  });
};

module.exports = { createTask };
