import express from "express";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// controller
const getUserProfile = (req, res) => {
  res.json({
    user: req.user,
  });
};

// 👇 THIS LINE YOU ASKED ABOUT
router.get("/me", protect, getUserProfile);

export default router;