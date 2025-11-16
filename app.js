import express from "express";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.config.js";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import profileRoutes from "./routes/profile.routes.js";
import expoRoutes from "./routes/expo.routes.js";
import userRoutes from "./routes/user.routes.js";


// DATABASE CONNECTION AND CREATING SERVER
connectDB();
const app = express();


// BODY PARSING & COOKIE PARSING
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// USER AUTH ROUTES
app.use("/api/auth", authRoutes);
app.use("/api", profileRoutes);
app.use("/api/expos", expoRoutes);
app.use("/api/users", userRoutes);



// ERROR HANDLING MIDDLEWARE
app.use(errorHandler);


// SERVER LISTENING
const port = process.env.PORT || 5000;
app.listen(port, () => {
     console.log(`Server is listening on port: ${port}`);
});