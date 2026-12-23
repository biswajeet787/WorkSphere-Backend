
const mongoose = require("mongoose");

const invitationSchema = new mongoose.Schema(
    {
        workspace: { //Which workspace the user is invited to
            type: mongoose.Schema.Types.ObjectId,
            ref: "workspace",
            required: true
        },

        invitedBy: { //Who sent the invitation
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },

        email: { //Who receives the invitation
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        tokenHash: { //Securely stored invitation token hash
            type: String,
            required: true
        },

        status: { //Current invitation state
            type: String,
            enum: ["pending", "accepted", "rejected", "expired"],
            default: "pending"
        },

        expiresAt: { //When the invitation becomes invalid
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("invitation", invitationSchema);


// Why tokenHash instead of token?

// We'll generate a random token, send the original token in the invitation link, and save only its hash in MongoDB. This prevents someone who accesses the database from directly using the invitation token.