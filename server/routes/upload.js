import express from "express";
import cloudinary from "../config/cloudinary.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// 🔥 upload buffer to cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "creator-platform" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(buffer);
  });
};

// 🚀 MAIN ROUTE
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      // debug (safe to remove later)
      console.log("FILE RECEIVED:", req.file);
      console.log("CLOUDINARY CONFIG:", cloudinary.config());
       console.log("CLOUDINARY CHECK:", cloudinary.config());

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file uploaded",
        });
      }

      const result = await uploadToCloudinary(req.file.buffer);

      return res.status(200).json({
        success: true,
        url: result.secure_url,
        publicId: result.public_id,
      });
    } catch (error) {
      console.log("UPLOAD ERROR:", error);

      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

// ❗ Multer error handler
router.use((error, req, res, next) => {
  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "File too large (max 5MB)",
    });
  }

  return res.status(400).json({
    success: false,
    message: error.message,
  });
});

export default router;