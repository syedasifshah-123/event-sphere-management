import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import sendEmail from "../utils/sendEmail.js";
import generateOtp from "../utils/generateOtp.js";
import { generateToken } from "../utils/token.js";

// REGISTER CONTROLLER
const registerController = async (req, res, next) => {
     try {

          const { name, email, password, role } = req.body;

          if (!name || !email || !password || !role) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are required!"
               });
          }

          const isUserExists = await User.findOne({ email });

          if (isUserExists) {
               return res.status(400).json({
                    success: false,
                    message: "User already exists!"
               });
          }


          const hashedPassword = await bcrypt.hash(password, 10);
          const OTP = generateOtp();
          const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);


          await sendEmail(email, "Verify OTP", `Hello, ${name}
          
               Thank you for registering on our platform.  
               To complete your account verification, please use the OTP given below:

               🔐 Your OTP: <b>${OTP}</b>

               This code is valid for the next 5 minutes.

               If you did not request this, please ignore this email.

               Regards,
               Event Spher Management

          `);

          const newUser = new User({
               name,
               email,
               password: hashedPassword,
               role,
               verifyOtp: OTP,
               verifyOtpExpiresAt: otpExpiresAt
          });

          await newUser.save();

          res.status(201).json({
               success: true,
               message: "OTP has been sent to your email. please verify OTP!",
          });

     } catch (err) {
          next(err);
     }
}




// VERIFY OTP
const verifyOtpController = async (req, res, next) => {
     try {

          const { email, otp } = req.body;
          const date = new Date();


          if (!email || !otp) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are required!"
               });
          }


          const user = await User.findOne({ email });


          if (!user) {
               return res.status(400).json({
                    success: false,
                    message: "User not found!"
               });
          }


          if (user.verifyOtp !== otp) {
               return res.status(400).json({
                    success: false,
                    message: "Invalid OTP!"
               });
          }


          if (user.verifyOtpExpiresAt < date) {
               return res.status(400).json({
                    success: false,
                    message: "OTP expired! Please request a new one.!"
               });
          }


          user.isAccountVerified = true;
          user.verifyOtp = 0;

          await user.save();

          res.status(200).json({
               success: true,
               message: "OTP Verified! You can now login."
          });

     } catch (err) {
          next(err);
     }
}




// LOGIN CONTROLLER
const loginController = async (req, res, next) => {
     try {

          const { email, password } = req.body;


          if (!email || !password) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are required!"
               });
          }


          const user = await User.findOne({ email });


          if (!user) {
               return res.status(400).json({
                    success: false,
                    message: "Invalid credentials!"
               });
          }


          if (!user.isAccountVerified) {
               return res.status(403).json({
                    success: false,
                    message: "Verify OTP first!"
               });
          }


          const isPasswordMatch = await bcrypt.compare(password, user.password);

          if (!isPasswordMatch) {
               return res.status(400).json({
                    success: false,
                    message: "Invalid credentials!"
               });
          }


          const token = generateToken(user._id, user.role);


          res.cookie("token", token, {
               httpOnly: true,
               secure: process.env.NODE_ENV === "production",
               sameSite: "lax",
               maxAge: 7 * 24 * 60 * 60 * 1000
          });


          await sendEmail(email, `Welcome ${user.name}!`, `
          
               Hello ${user.name},

               Welcome to EventSphere Management!

               We're excited to have you on board. With your account, you can now:

               - Explore upcoming expos and events
               - Register as an attendee or exhibitor
               - Manage your profile and preferences
               - Stay updated with the latest event notifications

               If you have any questions or need support, feel free to reach out to us at support@eventsphere.com.

               Happy exploring!

               Regards,
               EventSphere Management Team

          `);


          res.status(200).json({
               success: true,
               message: "Login successful!",
               token
          });

     } catch (err) {
          next(err);
     }
}





// FORGOT PASSWORD CONTROLLER
const forgotPasswordController = async (req, res, next) => {
     try {

          const { email } = req.body;


          if (!email) {
               return res.status(401).json({
                    success: false,
                    message: "Email field is required!"
               });
          }


          const user = await User.findOne({ email });


          if (!user) {
               return res.status(401).json({
                    success: false,
                    message: "Invalid email!"
               });
          }


          const OTP = generateOtp();
          const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);


          await sendEmail(email, "Reset Your Password - OTP Inside",
               `
               Hello ${user.name},
           
               We received a request to reset your password.
               To proceed, please use the OTP provided below:
           
               🔐 <b>Your Reset OTP: ${OTP}</b>
           
               This OTP is valid for the next 5 minutes.
               
               If you did not request a password reset, you can safely ignore this email.
           
               Regards,
               EventSphere Management Team
               `
          );


          user.resetPasswordOtp = OTP;
          user.resetPasswordOtpExpiresAt = otpExpiresAt;

          await user.save();


          res.status(200).json({
               success: true,
               message: "OTP has been sent to your email!"
          });

     } catch (err) {
          next(err);
     }
}





// RESET PASSWORD OTP CONTROLLER
const resetPasswordOtpController = async (req, res, next) => {
     try {

          const { email, otp } = req.body;
          const date = new Date();


          if (!email || !otp) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are required!"
               });
          }


          const user = await User.findOne({ email });


          if (!user) {
               return res.status(400).json({
                    success: false,
                    message: "User not found!"
               });
          }


          if (user.resetPasswordOtp !== otp) {
               return res.status(400).json({
                    success: false,
                    message: "Invalid OTP!"
               });
          }


          if (user.resetPasswordOtpExpiresAt < date) {
               return res.status(400).json({
                    success: false,
                    message: "OTP expired! Please request a new one.!"
               });
          }


          user.resetPasswordOtp = 0;

          await user.save();

          res.status(200).json({
               success: true,
               message: "OTP Verified! You can now reset password."
          });

     } catch (err) {
          next(err);
     }
}





// RESET PASSWORD CONTROLLER
const resetPasswordController = async (req, res, next) => {
     try {

          const { password, newPassword } = req.body;
          const { _id, name, email } = req.user;


          if (!password || !newPassword) {
               return res.status(200).json({
                    success: false,
                    message: "All fields are required!"
               });
          }


          const user = await User.findById(_id);

          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: "User not found!"
               });
          }


          const isPasswordMatch = await bcrypt.compare(password, user.password);


          if (!isPasswordMatch) {
               return res.status(404).json({
                    success: false,
                    message: "Invalid password!"
               });
          }


          if (password === newPassword) {
               return res.status(400).json({
                    success: false,
                    message: "New password cannot be the same as old password!"
               });
          }


          const hashedPassword = await bcrypt.hash(newPassword, 10);

          user.password = hashedPassword;
          await user.save();


          await sendEmail(email, `Your Password Has Been Successfully Changed`, `
               
               Hello ${name},

               We wanted to let you know that your password was successfully changed.

               If you made this change, no further action is required.

               However, if you did NOT change your password, please secure your account immediately by resetting your password or contacting our support team.

               Stay safe,
               EventSphere Management Team

          `);

          return res.status(200).json({
               success: true,
               message: "Password changed successfully!"
          });


     } catch (err) {
          next(err);
     }
}





// LOGOUT CONTROLLER
const logoutController = async (req, res, next) => {
     try {

          res.clearCookie("token", {
               httpOnly: true,
               secure: process.env.NODE_ENV === "production",
               sameSite: "lax"
          });

          return res.status(200).json({
               success: true,
               message: "Logged out successfully!"
          });


     } catch (err) {
          next(err);
     }
}




// EXPORTING ALL CONTROLLERS
export {
     registerController,
     verifyOtpController,
     loginController,
     forgotPasswordController,
     resetPasswordOtpController,
     resetPasswordController,
     logoutController
};