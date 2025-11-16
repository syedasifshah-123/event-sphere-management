import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

     name: { type: String, required: true },
     email: { type: String, required: true, trim: true, lowercase: true, unique: true },
     password: { type: String, required: true },

     role: {
          type: String,
          enum: ["admin", "exhibitor", "attendee"],
          required: true
     },
     
     avatar: { type: String, default: "Hey" },
     
     isAccountVerified: { type: Boolean, default: false },
     verifyOtp: { type: String, default: 0 },
     verifyOtpExpiresAt: { type: Date, default: 0 },
     resetPasswordOtp: { type: String, default: 0 },
     resetPasswordOtpExpiresAt: { type: Date, default: 0 },


}, { timestamps: true });

const User = mongoose.model("user", userSchema);

export default User;