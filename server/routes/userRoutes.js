import express from "express";
import {
  registerUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Create
router.post("/register", registerUser);

// Read
router.get("/", getAllUsers);
router.get("/:id", getUserById);

// Update
router.put("/:id", updateUser);

// Delete
router.delete("/:id", deleteUser);

export default router;