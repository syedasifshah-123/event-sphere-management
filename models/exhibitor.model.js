import mongoose from "mongoose";

const exhibitorSchema = new mongoose.Schema({

     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
     expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },

     companyName: { type: String, required: true },
     logo: String,
     description: String,
     products: [String],
     documents: [String],

     boothId: { type: mongoose.Schema.Types.ObjectId, ref: "Booth" },

     status: {
          type: String,
          enum: ["pending", "approved", "rejected"],
          default: "pending"
     }

}, { timestamps: true });

const Exhibitor = mongoose.model("exhibitor", exhibitorSchema);

export default Exhibitor;