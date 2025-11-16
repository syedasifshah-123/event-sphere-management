import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

     expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },

     title: { type: String, required: true },
     description: { type: String, required: true },

     speaker: String,
     hall: String,

     startTime: { type: Date, required: true },
     endTime: { type: Date, required: true },

}, { timestamps: true });

const Session = mongoose.model("session", sessionSchema);

export default Session;