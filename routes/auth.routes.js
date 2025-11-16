import express from "express";
import { 
     registerController, 
     verifyOtpController, 
     loginController, 
     forgotPasswordController, 
     resetPasswordOtpController,
     resetPasswordController,
     logoutController
} from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";


const authRoutes = express.Router();


authRoutes.post("/register", registerController);
authRoutes.post("/verify-otp", verifyOtpController);
authRoutes.post("/login", loginController);
authRoutes.post("/forgot-password", forgotPasswordController);
authRoutes.post("/reset-password-otp", resetPasswordOtpController);
authRoutes.post("/reset-password", authMiddleware, resetPasswordController);
authRoutes.post("/logout", authMiddleware, logoutController);


export default authRoutes;