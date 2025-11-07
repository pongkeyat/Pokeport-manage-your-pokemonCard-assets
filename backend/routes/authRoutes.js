const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getMe, logoutUser, updateProfilePic } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.post("/logout", logoutUser);
router.post("/upload-profile", protect, upload.single("profilePicture"), updateProfilePic);


module.exports = router;
