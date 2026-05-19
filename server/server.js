import express from "express";
import "./config/env.js";
import cors from "cors";
import mongoose from "mongoose";

import http from "http";
import { Server } from "socket.io";

import uploadRoutes from "./routes/upload.js";
import postRoutes from "./routes/post.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// =========================================
// MIDDLEWARE
// =========================================

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// =========================================
// DATABASE CONNECTION
// =========================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((error) => {
    console.log("❌ MongoDB Error:", error);
  });

// =========================================
// CREATE HTTP SERVER
// =========================================

const server = http.createServer(app);

// =========================================
// SOCKET.IO SETUP
// =========================================

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// =========================================
// TEMP SOCKET AUTH (FOR TESTING)
// =========================================

io.use((socket, next) => {
  next();
});

// =========================================
// SOCKET CONNECTION
// =========================================

io.on("connection", (socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// =========================================
// ROUTES
// =========================================

app.use("/api/upload", uploadRoutes);
app.use("/api/posts", postRoutes(io));
app.use("/api/auth", authRoutes);

// =========================================
// DEFAULT ROUTE
// =========================================

app.get("/", (req, res) => {
  res.send("API Running...");
});

// =========================================
// START SERVER
// =========================================

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});