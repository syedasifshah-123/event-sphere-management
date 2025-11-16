import express from "express";
import {
     getUsersController,
     getUserDetailController,
     userDeleteController
} from "../controllers/user.controller.js";
import isAdmin from "../middlewares/auth.middleware.js";


const userRoutes = express.Router();


userRoutes.get("/", isAdmin, getUsersController);
userRoutes.get("/:id/detail", isAdmin, getUserDetailController);
userRoutes.delete("/:id/delete", isAdmin, userDeleteController);


export default userRoutes;