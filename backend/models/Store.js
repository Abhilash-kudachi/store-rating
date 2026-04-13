import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    address: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Store", storeSchema);