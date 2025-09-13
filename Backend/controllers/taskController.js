const mongoose = require("mongoose");
const taskModel = require("../models/TaskModel");

// To create a Task - POST
const createTask = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.userId;

  try {
    const task = await taskModel.create({ 
      title, 
      description, 
      userId 
    });
    res.status(200).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// To get all Tasks - GET
const getTasks = async (req, res) => {
  const userId = req.user.userId;
  
  try {
    const tasks = await taskModel.find({ userId });
    res.status(200).json(tasks);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// To get a single Task - GET
const getSingleTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task Not Found" });
  }
  try {
    const singleTask = await taskModel.findOne({ _id: id, userId });
    if (!singleTask) {
      return res.status(404).json({ error: "Task Not Found" });
    }
    res.status(200).json(singleTask);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// To update a task - PATCH
const updateTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task Not Found" });
  }

  try {
    const task = await taskModel.findOneAndUpdate(
      {
        _id: id,
        userId,
      },
      {
        ...req.body,
      },
      { new: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: "Task Not Found" });
    }
    
    res.status(200).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// Delete task - DELETE
const deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;
  
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Task Not Found" });
  }

  try {
    const task = await taskModel.findOneAndDelete({ _id: id, userId });
    
    if (!task) {
      return res.status(404).json({ error: "Task Not Found" });
    }
    
    res.status(200).json(task);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  getSingleTask,
  updateTask,
  deleteTask,
};
