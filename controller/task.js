const Task = require("../db/models/task");
const CustomError = require("../error/error");
const { Tasks } = require("../data");
const getAllTasks = async (req, res , next) => {
  try {
    const tasks = await Task.find({});
    if(tasks.length < 1){
     return next(new CustomError("No tasks found", 404));
    }
    res.status(200).json({ success: true, msg: "All tasks", tasks });
  } catch (error) {
    next(CustomError("Failed to fetch tasks", 500));
  }
};

const postNewTask = async (req, res , next) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      msg: "New task added",
      task,
    });
  } catch (error) {
    next(error);
  }
};

const gettask = async (req, res , next) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task){
   return res.status(404).json({
      success: false,
      msg: `No task with the id ${id} was found`,
    });
  }
  res.status(200).json({
    success: true,
    msg: "Task found",
    task,
  });
  
};

const deletetask = async (req, res , next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id });
    if (!task) {
      return res.status(404).json({
        success: false,
        msg: `No task with the id ${id} was found`,
      });
    }
    res.status(200).json({
      success: true,
      msg: "Task deleted successfully",
    });
  } catch (err) {
   next(err)
  }
};
const updatetask = async (req, res , next) => {
  try{
    const { id } = req.params;
    const task =  await Task.findOneAndUpdate({ _id: id } , req.body , {
      new: true,
      runValidators: true,
    })
    if(!task){
      return res.status(404).json({
        success: false,
        msg: `No task with the id ${id} was found`,
      });
    }
    res.status(200).json({
      success: true,
      msg: "Task updated successfully",
      data: task
    });
  }catch(err){
    next(err)
  }
}; 

module.exports = {
  getAllTasks,
  postNewTask,
  gettask,
  deletetask,
  updatetask,
};
