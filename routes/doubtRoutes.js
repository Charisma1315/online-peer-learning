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
// Route to update a specific doubt
router.put("/update/:id", async (req, res) => {
  try {
    const updatedDoubt = await Doubt.findByIdAndUpdate(
      req.params.id, // The ID from the URL
      {
        title: req.body.title,
        description: req.body.description,
      },
      { new: true }, // This option returns the modified document instead of the original
    );

    if (!updatedDoubt) {
      return res.status(404).json({ message: "Doubt not found" });
    }

    res.json(updatedDoubt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
// Route to delete a specific doubt
router.delete("/delete/:id", async (req, res) => {
  try {
    const deletedDoubt = await Doubt.findByIdAndDelete(req.params.id);

    if (!deletedDoubt) {
      return res.status(404).json({ message: "Doubt not found" });
    }

    res.json({ message: "Doubt deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
