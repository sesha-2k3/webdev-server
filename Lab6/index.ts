import mongoose from "mongoose";
export default function Lab6(app) {
  app.get("/lab6/status", (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json({
      status: states[mongoose.connection.readyState] ?? "unknown",
      database: mongoose.connection.name,
    });
  });
}
