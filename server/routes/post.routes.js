import express from "express";

import Post from "../models/post.model.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();


// =========================================
// ROUTES FUNCTION
// =========================================

const postRoutes = (io) => {

  // =========================================
  // CREATE POST
  // =========================================

  router.post("/", authMiddleware, async (req, res) => {

    try {

      const { title, content } = req.body;

      // =========================================
      // CREATE NEW POST
      // =========================================

      const newPost = new Post({
        title,
        content,
        createdBy: req.user.id,
      });


      // =========================================
      // SAVE POST
      // =========================================

      const savedPost = await newPost.save();


      // =========================================
      // EMIT REAL-TIME EVENT
      // =========================================

      io.emit("newPost", {

        message: `New post created by ${req.user.name}`,

        post: {
          _id: savedPost._id,
          title: savedPost.title,
          createdBy: req.user.name,
        },

      });


      // =========================================
      // SEND RESPONSE
      // =========================================

      res.status(201).json({
        success: true,
        data: savedPost,
      });

    } catch (error) {

      console.error("Create Post Error:", error);

      res.status(500).json({
        success: false,
        message: error.message,
      });

    }

  });


  // =========================================
  // RETURN ROUTER
  // =========================================

  return router;
};

export default postRoutes;