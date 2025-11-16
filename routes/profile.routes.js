import express from "express";
import { getProfileController, updateProfileController } from "../controllers/profile.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import parser from "../config/multerStorage.config.js";


const profileRoutes = express.Router();


profileRoutes.get("/profile", authMiddleware, getProfileController);
profileRoutes.post("/update-profile", authMiddleware, parser.single("avatar"), updateProfileController);


export default profileRoutes;