import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";
import postRoutes from "./routes/post.routes.js";
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", healthRoutes);
app.use("/api", postRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});