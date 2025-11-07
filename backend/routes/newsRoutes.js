const express = require("express");
const { getPokemonNews } = require("../controllers/newsController");

const router = express.Router();

// 🗞️ GET /api/news
router.get("/", getPokemonNews);

module.exports = router;
