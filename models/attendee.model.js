import mongoose from "mongoose";

const attendeeSchema = new mongoose.Schema({

     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
     expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true }

}, { timestamps: true });

const Attendee = mongoose.model("attendee", attendeeSchema);

export default Attendee;