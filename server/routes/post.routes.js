import express from "express";
import Post from "../models/post.model.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();


// CREATE POST
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, coverImage } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    // Create new post
    const newPost = new Post({
      title,
      content,
      coverImage: coverImage || null,
      author: req.user._id
    });

    // Save to MongoDB
    await newPost.save();

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post: newPost
    });

  } catch (error) {
    console.error("Create Post Error:", error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// GET ALL POSTS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    console.error("Fetch Posts Error:", error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

export default router;