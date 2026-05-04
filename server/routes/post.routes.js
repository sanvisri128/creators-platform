import express from "express";
import {
  createPost,
  getPosts,
} from "../controllers/post.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * CREATE POST
 */
router.post("/", protect, createPost);

/**
 * GET POSTS (with pagination)
 */
router.get("/", protect, getPosts);

export default router;