const Collection = require("../models/Collection");

// ✅ Add card to user's collection
exports.addToCollection = async (req, res) => {
  try {
    const { name, image, rarity, price } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Card name is required" });
    }

    // Check if already added
    const exists = await Collection.findOne({ user: req.user._id, name });
    if (exists) {
      return res.status(400).json({ message: "Card already in collection" });
    }

    // ✅ Save full card info
    const newCollection = await Collection.create({
      user: req.user._id,
      name,
      image,
      rarity,
      price,
    });

    res.status(201).json(newCollection);
  } catch (error) {
    console.error("Error adding to collection:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all cards in user's collection
exports.getUserCollection = async (req, res) => {
  try {
    const collection = await Collection.find({ user: req.user._id });
    res.status(200).json(collection);
  } catch (error) {
    console.error("Error fetching collection:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Remove card from collection by name
exports.removeFromCollection = async (req, res) => {
  try {
    const deleted = await Collection.findOneAndDelete({
      user: req.user._id,
      name: req.params.name,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Card not found in collection" });
    }

    res.status(200).json({ message: "Card removed successfully" });
  } catch (error) {
    console.error("Error removing from collection:", error);
    res.status(500).json({ message: error.message });
  }
};
