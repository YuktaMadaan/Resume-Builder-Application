const express = require("express");
const {
  registerUser,
  loginUser,
  getUserProfile,
  getUserById,
  uploadProfileImage,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const router = express.Router();

// Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);     // current logged-in user
router.get("/profile/:id", protect, getUserById);    // any user by id

// Upload image route (make public so signup can upload before auth)
router.post("/upload-image", upload.single("image"), uploadProfileImage);

module.exports = router;
