const express=require("express");
const { createProject, getAllProjects, updateProjectStatus } = require("../controllers/projectController");

const projectRouter=express.Router();

projectRouter.post("/workspaces/:id/projects",createProject)
projectRouter.get("/workspaces/:id/projects",getAllProjects)
projectRouter.patch("/projects/:id",updateProjectStatus)

module.exports=projectRouter