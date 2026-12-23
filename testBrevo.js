
require("dotenv").config();

const brevo = require("./configure/brevo");

const sendTestEmail = async () => {
    try {
        const response = await brevo.transactionalEmails.sendTransacEmail({
            sender: {
                name: process.env.BREVO_SENDER_NAME,
                email: process.env.BREVO_SENDER_EMAIL
            },

            to: [
                {
                    email: "YOUR_EMAIL@gmail.com"
                }
            ],

            subject: "WorkSphere - Brevo Test",
            htmlContent: `
                <h2>Hello from WorkSphere!</h2>
                <p>Brevo email integration is working successfully.</p>
            `
        });

        console.log("Email sent successfully!");
        console.log("Message ID:", response.messageId);

    } catch (error) {
        console.error("Email sending failed:");
        console.error(error.message || error);
    }
};

sendTestEmail();
