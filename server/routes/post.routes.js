import express from "express";
import Post from "../models/post.model.js";

const router = express.Router();

export default function postRoutes(io) {

  // =========================================
  // GET POSTS
  // =========================================

  router.get("/", async (req, res) => {

    try {

      const posts = await Post.find().sort({ createdAt: -1 });

      res.json({
        success: true,
        posts,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  });

  // =========================================
  // CREATE POST
  // =========================================

  router.post("/", async (req, res) => {

    try {

      const post = await Post.create(req.body);

      // =========================================
      // SOCKET EMIT
      // =========================================

      io.emit("new-post", post);

      res.status(201).json({
        success: true,
        post,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  });

  return router;

}