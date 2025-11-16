import express from "express";
import {
     createExpoController,
     getExpoController,
     publishExpoController,
     updateExpoController,
     archiveExpoController,
     deleteExpoController
} from "../controllers/expo.controller.js";
import isAdmin from "../middlewares/auth.middleware.js";


const expoRoutes = express.Router();


expoRoutes.get("/", getExpoController);
expoRoutes.post("/create", isAdmin, createExpoController);
expoRoutes.put("/:id/update", isAdmin, updateExpoController);
expoRoutes.patch("/:id/publish", isAdmin, publishExpoController);
expoRoutes.patch("/:id/archive", isAdmin, archiveExpoController);
expoRoutes.delete("/:id/delete", isAdmin, deleteExpoController);


export default expoRoutes;