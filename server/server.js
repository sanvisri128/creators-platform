import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { connectDB } from "./config/db.js";

import healthRoutes from "./routes/health.routes.js";
import postRoutes from "./routes/post.routes.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Connect Database
connectDB();

// ✅ CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// ✅ Middleware
app.use(express.json());

// ✅ Routes
app.use("/api", healthRoutes);        // /api/health
app.use("/api", postRoutes);          // /api/posts
app.use("/api/users", userRoutes);    // /api/users/register
app.use("/api/auth", authRoutes);     // /api/auth/login

// ✅ Root Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Server Start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});