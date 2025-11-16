import mongoose from "mongoose";

const boothSchema = new mongoose.Schema({

     expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },

     boothNumber: { type: String, required: true },
     size: String,
     price: Number,
     isBooked: { type: Boolean, default: false },
     
     bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Exhibitor" }

}, { timestamps: true });

const Booth = mongoose.model("booth", boothSchema);

export default Booth;