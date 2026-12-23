const Project = require("../models/project");

// create project
const createProject = async (req, res) => {
    try {
        const {id}=req.params;
        const {projectName,description,startDate,dueDate}=req.body;
        
        if (startDate>dueDate) {
            return res.status(500).send("The Due date should not be less than Start date")
        }
        
        const project=await Project.create({...req.body,workspace:id})
        
        res.status(201).json({message:"project created successfully",project})
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// get all the projects
const getAllProjects=async(req,res)=>{
    try {
        const {id}=req.params;
        const projects=await Project.find({workspace:id});

        if(!projects){
            res.status(404).send("projects not found")
        }

        res.status(200).json({
            message:"projects fetched sucessfully",
            projects
        })

    } catch (error) {
        res.status(500).send(error.message)
    }
}

// Upadate the project Status 
const updateProjectStatus=async(req,res)=>{
    try {
        const {id}=req.params
        const project=await Project.findByIdAndUpdate(id,req.body,{new:true});

        if(!project){
            return res.send(404).send("Project not found")
        }

        res.status(201).json({
            message:"Update project status sucessfully",
            project
        })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports={createProject,getAllProjects,updateProjectStatus}