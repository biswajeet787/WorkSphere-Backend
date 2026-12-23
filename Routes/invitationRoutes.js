
const express = require("express");
const router = express.Router();

const {
    sendInvitation,
    getMyInvitations,
    acceptInvitation,
    rejectInvitation
} = require("../controllers/invitationController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/:workspaceId", authMiddleware, sendInvitation);

router.get("/my", authMiddleware, getMyInvitations);

router.post("/:token/accept", authMiddleware, acceptInvitation);

router.post("/:token/reject", authMiddleware, rejectInvitation);

module.exports = router;
