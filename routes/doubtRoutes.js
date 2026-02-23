const express = require("express");
const router = express.Router();
const Doubt = require("../models/Doubt"); // Import the model we just made

// Route to create a new doubt
router.post("/add", async (req, res) => {
  try {
    const newDoubt = new Doubt({
      title: req.body.title,
      description: req.body.description,
      author: req.body.author,
    });

    const savedDoubt = await newDoubt.save();
    res.status(201).json(savedDoubt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Route to get all doubts
router.get("/all", async (req, res) => {
  try {
    const doubts = await Doubt.find(); // This looks for everything in the "doubts" collection
    res.json(doubts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
