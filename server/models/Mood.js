const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
  emoji: String,
  vibe: String,
  note: String,
  gradient: String,
  image: String,
  time: String,
});

module.exports = mongoose.model("Mood", MoodSchema);