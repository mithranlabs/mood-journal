const express = require("express");
const router = express.Router();

const Mood = require("../models/Mood");

// GET ALL ENTRIES
router.get("/", async (req, res) => {
  try {
    const moods = await Mood.find().sort({ _id: -1 });
    res.json(moods);
  } catch (error) {
    res.status(500).json(error);
  }
});

// SAVE ENTRY
router.post("/", async (req, res) => {
  try {
    const newMood = new Mood(req.body);
    await newMood.save();

    res.status(201).json(newMood);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;