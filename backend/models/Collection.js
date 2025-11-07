const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: { type: String, required: true },
  image: { type: String },
  rarity: { type: String },
  price: { type: Number },
 
});

module.exports = mongoose.model("Collection", collectionSchema);
