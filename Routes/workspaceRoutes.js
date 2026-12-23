const express=require("express");
const { createWorkSpace, AllWorkspace, singleWorkspace, leaveWorkspace } = require("../controllers/workSpaceController");
const authMiddleware = require("../middleware/authMiddleware");

const WorkpaceRouter=express.Router();

WorkpaceRouter.post("/workspaces",authMiddleware,createWorkSpace)
WorkpaceRouter.get("/workspaces",authMiddleware,AllWorkspace)
WorkpaceRouter.get("/workspaces/:id",singleWorkspace)

module.exports=WorkpaceRouter