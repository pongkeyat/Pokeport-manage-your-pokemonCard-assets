const Card = require("../models/Cards");

// ✅ Get all cards
exports.getCards = async (req, res) => {
  try {
    const cards = await Card.find();
    res.status(200).json(cards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single card by ID
exports.getCardById = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: "Card not found" });
    res.status(200).json(card);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Add new card
// ✅ Add one or many cards
exports.createCard = async (req, res) => {
  try {
    // If user sends an array of cards → insertMany
    if (Array.isArray(req.body)) {
      const cards = await Card.insertMany(req.body);
      return res.status(201).json({
        message: `${cards.length} cards added successfully`,
        data: cards,
      });
    }

    // Otherwise, single card
    const { name, rarity, image, price } = req.body;
    const card = await Card.create({ name, rarity, image, price });
    res.status(201).json({
      message: "Single card added successfully",
      data: card,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// ✅ Update card
exports.updateCard = async (req, res) => {
  try {
    const updated = await Card.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Card not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ Delete card
exports.deleteCard = async (req, res) => {
  try {
    const deleted = await Card.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Card not found" });
    res.status(200).json({ message: "Card deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
