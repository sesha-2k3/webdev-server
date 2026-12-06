import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";
export default function Lab6(app) {
  app.get("/lab6/status", (req, res) => {
    const configured = !!process.env.DATABASE_CONNECTION_STRING;
    const mongo = mongoose.connection.readyState === 1;
    res.json({
      mongo,
      database: mongo ? mongoose.connection.name : "not configured",
      ...(configured ? {} : { note: "DATABASE_CONNECTION_STRING is not set." }),
    });
  });
  TodoRoutes(app);
}
