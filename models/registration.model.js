import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({

     attendeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Attendee", required: true },
     expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },

     price: Number,

     paymentStatus: {
          type: String,
          enum: ["pending", "completed", "failed"],
          default: "pending"
     }

}, { timestamps: true });

const Registration = mongoose.model("registration", registrationSchema);

export default Registration;