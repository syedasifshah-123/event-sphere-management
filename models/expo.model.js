import mongoose from "mongoose";

const expoSchema = new mongoose.Schema({

     title: { type: String, required: true },
     description: { type: String, required: true },
     startDate: { type: Date, required: true },
     endDate: { type: Date, required: true },
     theme: { type: String, required: true },
     venue: { type: String, required: true },
     city: { type: String, required: true },
     country: { type: String, required: true },
     status: {
          type: String,
          enum: ["publish", "archive", "draft"],
     }

}, { timestamps: true });

const Expo = mongoose.model("expo", expoSchema);

export default Expo;