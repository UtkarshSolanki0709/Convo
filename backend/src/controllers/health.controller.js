import mongoose from "mongoose";

export const getHealthStatus = async (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;

  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? "ok" : "degraded",
    backend: "up",
    database: {
      status: dbReady ? "connected" : "disconnected",
      readyState: mongoose.connection.readyState,
      name: mongoose.connection.name || null,
    },
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
};
