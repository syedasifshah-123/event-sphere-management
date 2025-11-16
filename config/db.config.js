import mongoose from "mongoose";

const connectDB = async () => {
     try {
          
          const DB_URI = process.env.DB_URI;
          await mongoose.connect(DB_URI);
          console.log("✅ Database connected...");

     } catch (err) {

          console.log("❌ Failed to connect database...");
          await process.exit(1);
          console.log(err);
          
     }
}

export default connectDB;