const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rarity: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true }
});

module.exports = mongoose.model("Card", cardSchema);
