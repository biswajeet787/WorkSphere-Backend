const workSpace = require("../models/workSpace");

// create workSpace
const createWorkSpace = async (req, res) => {
    try {
        const { userId } = req.user
        const { name, description, owner } = req.body;

        const workspace = await workSpace.create({ name, description, owner: userId, members:[userId] });        

        res.status(201).json({
            message: "workSpace created successfully",
            workspace
        })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// get All the workSpace
const AllWorkspace = async (req, res) => {
    try {
        const { userId } = req.user;
        const currPage=req.query.page || 1;
        const limit=req.query.limit || 10;
         
        const skip=(currPage-1)*limit;

        const workspaces = await workSpace.find({ owner: userId }).skip(skip).limit(limit)

        res.status(200).json({
            message: "All the Workspace fetched",
            workspaces
        })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

// get single workspace
const singleWorkspace=async(req,res)=>{
    try {
        const {id}=req.params
        const workspace=await workSpace.findById(id)

        res.status(200).json({
            message:"fetched workSpace successfully",
            workspace
        })
    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports={createWorkSpace,AllWorkspace,singleWorkspace}