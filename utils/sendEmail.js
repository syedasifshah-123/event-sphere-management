import transporter from "../config/nodemailer.config.js";

const sendEmail = async (to, subject, message) => {
     try {

          const mailOptions = {
               from: process.env.SENDER_EMAIL,
               to,
               subject,
               text: message,
          };

          await transporter.sendMail(mailOptions);

     } catch (error) {
          console.error(`Error sending email: ${error.message}`);
     }
};

export default sendEmail;