const express = require("express");
const router = express.Router();
const { addToCollection, getUserCollection, removeFromCollection } = require("../controllers/collectionController");
const { protect } = require("../middleware/authMiddleware");

router.post("/add", protect, addToCollection);
router.get("/", protect, getUserCollection);
router.delete("/remove/:name", protect, removeFromCollection);

module.exports = router;
