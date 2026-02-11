const express = require("express");
const { createTask } = require("../controllers/task.controller");

const router = express.Router();

router.post("/schedule", createTask);

module.exports = router;
