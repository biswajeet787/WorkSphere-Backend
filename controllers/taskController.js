const Project = require("../models/project");
const Task = require("../models/task");

// create task
const createTask = async (req, res) => {
    try {
        const { id } = req.params;

        // find project details by id params
        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).send("")
        }

        const workspace = project.workspace

        const task = await Task.create({ ...req.body, workspace, project: id,assignee:null,creator:null });

        res.status(201).json({
            message: "task created successfully",
            task
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
}

// get all the task
const getTasks = async (req, res) => {
    try {
        const {id}=req.params;
        const tasks=await Task.find({project:id});
        if(!tasks){
            return res.status(404).send("tasks not found");
        }

        res.status(200).json({
            message:"Tasks fetched successfull",
            tasks
        })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// update the task
const updateTask=async(req,res)=>{
    try {
        const {id}=req.params
        const task=await Task.findByIdAndUpdate(id,req.body,{new:true});

        if(!task){
           return res.status(404).send("task not found")
        }

        res.status(201).json({
            message:"task updated sucessfully",
            task
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
}

// update the status of task
const taskStatusUpdate=async(req,res)=>{
    try {
        const {id}=req.params;
        const status=req.body;

        const task=await Task.findByIdAndUpdate(id,status,{new:true});

        if(!task){
           return res.status(404).send("task not found")
        }

        res.status(201).json({
            message:"task updated sucessfully",
            task
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports={createTask,getTasks,updateTask,taskStatusUpdate};
