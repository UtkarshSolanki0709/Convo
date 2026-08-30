import mongoose from "mongoose";

const keepaliveSchema = new mongoose.Schema({
  _id: { type: Number, default: 1 },
  lastPing: { type: Date, default: Date.now },
});

export const Keepalive = mongoose.model("Keepalive", keepaliveSchema);
