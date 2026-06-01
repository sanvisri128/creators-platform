import express from "express";
import Post from "../models/post.model.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// ==========================
// CREATE POST
// ==========================
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, coverImage } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const newPost = new Post({
      title,
      content,
      coverImage: coverImage || null,
      author: req.user.id,
    });

    await newPost.save();

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    console.error("Create Post Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================
// GET ALL POSTS
// ==========================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    console.error("Fetch Posts Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================
// UPDATE POST
// ==========================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content, coverImage } = req.body;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        coverImage,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    console.error("Update Post Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================
// DELETE POST
// ==========================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);

    if (!deletedPost) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    console.error("Delete Post Error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;