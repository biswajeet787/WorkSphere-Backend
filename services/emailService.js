
const brevo = require("../configure/brevo");

const sendEmail = async ({ to, subject, htmlContent }) => {
    try {
        const response = await brevo.transactionalEmails.sendTransacEmail({
            sender: {
                name: process.env.BREVO_SENDER_NAME,
                email: process.env.BREVO_SENDER_EMAIL
            },
            to: [{ email: to }],
            subject,
            htmlContent
        });

        return response;
    } catch (error) {
        console.error("Email sending error:", error.message || error);
        throw error;
    }
};

module.exports = sendEmail;
