const mongoose=require("mongoose");

const taskSchema=new mongoose.Schema({
    workspace:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"workspace",
        index:true
    },
    project:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"project",
        index:true
    },

    // core details of task
    title:{
        type:String,
        required:[true,"title is required"],
        trim:true,
        unique:true
    },
    description:{
        type:String,
        required:[true,"description is required"],
        trim:true
    },
    assignee:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    creator:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    priority:{
        type:String,
        enum:["low", "medium", "high","urgent"],
        default:"medium"
    },
    status:{
        type:String,
        enum:["planning", "in progress", "completed"],
        default:"planning"
    },

    // timeline
    dueDate:{
        type:String,
        trim:true,
    }
})

const Task=mongoose.model("task",taskSchema)
module.exports=Task