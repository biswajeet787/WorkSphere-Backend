const mongoose = require("mongoose");

const workSpaceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]
},
    {
        timestamps: true
    }
)

const workSpace = mongoose.model("workspace", workSpaceSchema)
module.exports = workSpace