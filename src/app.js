import express from "express";
import "./config/db.js";
import adminRoutes from "./routes/admin.route.js"

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use('/admin',adminRoutes)
export default app;
