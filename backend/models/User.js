import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 20, maxlength: 60 },
    email: { type: String, unique: true },
    password: String,
    address: { type: String, maxlength: 400 },
    role: {
      type: String,
      enum: ["ADMIN", "USER", "STORE_OWNER"],
      default: "USER",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);