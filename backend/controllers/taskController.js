const Task = require("../models/Task");
const redisClient = require("../config/redis");

const createTask = async (req, res) => {
  try {
    const { title, inputText, operation } = req.body;

    const task = await Task.create({
      userId: req.user.id,
      title,
      inputText,
      operation,
      status: "pending",
    });

    await redisClient.lPush("tasks", task._id.toString());
    
    res.status(201).json({
      message: "Task created",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createTask, getTasks };