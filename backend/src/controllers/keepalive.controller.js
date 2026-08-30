import { Keepalive } from "../models/Keepalive.js";

export const ping = async (req, res) => {
  try {
    await Keepalive.findByIdAndUpdate(
      1,
      { lastPing: new Date() },
      { upsert: true }
    );

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Keepalive failed:", err);
    res.status(500).json({ ok: false });
  }
};
