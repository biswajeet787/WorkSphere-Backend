const express=require("express");
const { createTask, getTasks, updateTask, taskStatusUpdate } = require("../controllers/taskController");

const taskRouter=express.Router();

taskRouter.post("/projects/:id/tasks",createTask)
taskRouter.get("/projects/:id/tasks",getTasks)
taskRouter.patch("/tasks/:id",updateTask)
taskRouter.patch("/tasks/:id/status",taskStatusUpdate);

module.exports=taskRouter