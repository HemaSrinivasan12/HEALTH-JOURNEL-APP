const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Updated Meditation model
const MeditationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date },
  endTime: { type: Date },
  mood: { type: String },
  gratitude: { type: String },
  breathingCycles: { type: Number },
  date: { type: Date, default: Date.now }
});
const Meditation = mongoose.model('Meditation', MeditationSchema);

// Create meditation log
router.post('/', async (req, res) => {
  try {
    console.log('Received meditation log:', req.body);
    const meditation = new Meditation(req.body);
    await meditation.save();
    res.status(201).json(meditation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all meditations for a user
router.get('/:userId', async (req, res) => {
  try {
    const meditations = await Meditation.find({ user: req.params.userId });
    res.json(meditations);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router; 