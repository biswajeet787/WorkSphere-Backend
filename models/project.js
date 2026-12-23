const mongoose = require("mongoose");

const prejectSchema = new mongoose.Schema({
    workspace: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "workspace",
        required: [true, "workspace reference is required"],
        index: true
    },

    // project deatils
    projectName: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },

    // Start and end dates
    startDate: {
        type:String,
        required:true,
        trim:true
    },
    dueDate: {
        type: String,
        trim:true
    },

    status: {
        type: String,
        enum: ["planning", "in progress", "completed"],
        default: "planning"
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]
})

const Project=mongoose.model("project",prejectSchema)

module.exports=Project