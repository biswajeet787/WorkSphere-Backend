const crypto = require("crypto");

const Workspace = require("../models/workSpace");
const Invitation = require("../models/invitation");
const User = require("../models/user");
const sendEmail = require("../services/emailService");

const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));

// 1. Send workspace invitation
const sendInvitation = async (req, res) => {
  try {
    const { userId } = req.user;

    const currentUser = await User.findById(userId);

    if (!currentUser) {
      return res.status(404).json({
        message: "Logged-in user not found",
      });
    }

    const inviterEmail = currentUser.email.toLowerCase();

    const { workspaceId } = req.params;
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find workspace
    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found",
      });
    }

    // Only workspace owner can invite
    if (String(workspace.owner) !== String(userId)) {
    return res.status(403).json({
        message: "Only workspace owner can invite members"
    });
}

    // Find invited user
    const invitedUser = await User.findOne({
      email: normalizedEmail,
    });

    // Prevent inviting yourself
    if (normalizedEmail === inviterEmail) {
      return res.status(400).json({
        message: "You cannot invite yourself",
      });
    }

    // Prevent inviting an existing member
    if (
      invitedUser &&
      workspace.members.some(
        (member) => member.toString() === invitedUser._id.toString(),
      )
    ) {
      return res.status(400).json({
        message: "User is already a workspace member",
      });
    }

    // Prevent duplicate pending invitation
    const existingInvitation = await Invitation.findOne({
      workspace: workspaceId,
      email: normalizedEmail,
      status: "pending",
      expiresAt: { $gt: new Date() },
    });

    if (existingInvitation) {
      return res.status(409).json({
        message: "An invitation is already pending for this email",
      });
    }

    // Generate secure invitation token
    const token = crypto.randomBytes(32).toString("hex");

    // Store only token hash
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Invitation expires after 24 hours
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const invitation = await Invitation.create({
      workspace: workspaceId,
      invitedBy: userId,
      email: normalizedEmail,
      tokenHash,
      expiresAt,
    });

    // Invitation link
    const invitationLink = `${process.env.FRONTEND_URL}/accept-invitation/${token}`;

    // Send invitation email
    try {
      await sendEmail({
        to: normalizedEmail,
        subject: "You are invited to join a WorkSphere workspace",
        htmlContent: `
                    <h2>Workspace Invitation</h2>

                    <p>You have been invited to join
                    <strong>${escapeHtml(workspace.name)}</strong>

                    <p>Click below to accept the invitation:</p>

                    <a href="${invitationLink}">
                        Accept Invitation
                    </a>

                    <p>This invitation expires in 24 hours.</p>
                `,
      });
    } catch (emailError) {
      // Remove invitation if email sending fails
      await Invitation.findByIdAndDelete(invitation._id);
      throw emailError;
    }

    return res.status(201).json({
      message: "Invitation sent successfully",
      invitation: {
        id: invitation._id,
        email: invitation.email,
        status: invitation.status,
        expiresAt: invitation.expiresAt,
      },
    });
  } catch (error) {
    console.error("Send invitation error:", error);

    return res.status(500).json({
      message: "Failed to send invitation",
      error: error.message,
    });
  }
};

// 2. Get invitations received by logged-in user
const getMyInvitations = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user.userId);

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const email = currentUser.email.toLowerCase();

    const invitations = await Invitation.find({
      email,
      status: "pending",
      expiresAt: { $gt: new Date() },
    })
      .populate("workspace", "name description")
      .populate("invitedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Invitations fetched successfully",
      invitations,
    });
  } catch (error) {
    console.error("Get invitations error:", error);

    return res.status(500).json({
      message: "Failed to fetch invitations",
      error: error.message,
    });
  }
};

// 3. Accept workspace invitation
const acceptInvitation = async (req, res) => {
  try {
    const { token } = req.params;
    const currentUser = await User.findById(req.user.userId);

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const email = currentUser.email.toLowerCase();

    if (!email) {
      return res.status(400).json({
        message: "User email not found",
      });
    }

    // Hash received token
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Find valid pending invitation
    const invitation = await Invitation.findOne({
      tokenHash,
      email,
      status: "pending",
      expiresAt: { $gt: new Date() },
    });

    if (!invitation) {
      return res.status(400).json({
        message: "Invalid, expired or already used invitation",
      });
    }

    const workspace = await Workspace.findById(invitation.workspace);

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace no longer exists",
      });
    }

    // Add user to workspace without duplicates
    await Workspace.updateOne(
      { _id: workspace._id },
      { $addToSet: { members: req.user.userId } },
    );

    // Mark invitation as accepted
    invitation.status = "accepted";
    await invitation.save();

    return res.status(200).json({
      message: "You have successfully joined the workspace",
      workspaceId: workspace._id,
    });
  } catch (error) {
    console.error("Accept invitation error:", error);

    return res.status(500).json({
      message: "Failed to accept invitation",
      error: error.message,
    });
  }
};

// 4. Reject workspace invitation
const rejectInvitation = async (req, res) => {
  try {
    const { token } = req.params;
    const currentUser = await User.findById(req.user.userId);

    if (!currentUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const email = currentUser.email.toLowerCase();

    if (!email) {
      return res.status(400).json({
        message: "User email not found",
      });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const invitation = await Invitation.findOne({
      tokenHash,
      email,
      status: "pending",
      expiresAt: { $gt: new Date() },
    });

    if (!invitation) {
      return res.status(400).json({
        message: "Invalid, expired or already used invitation",
      });
    }

    invitation.status = "rejected";
    await invitation.save();

    return res.status(200).json({
      message: "Invitation rejected successfully",
    });
  } catch (error) {
    console.error("Reject invitation error:", error);

    return res.status(500).json({
      message: "Failed to reject invitation",
      error: error.message,
    });
  }
};

module.exports = {
  sendInvitation,
  getMyInvitations,
  acceptInvitation,
  rejectInvitation,
};
