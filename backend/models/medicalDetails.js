const mongoose = require('mongoose');

const dreamSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  dreamDate: { type: Date, required: true },
  sleepQuality: { type: Number, min: 1, max: 10, required: true },
  mood: { type: String, enum: ['euphoric', 'happy', 'neutral', 'anxious', 'fearful', 'sad'], required: true },
  dreamType: { type: String, enum: ['lucid', 'nightmare', 'recurring', 'prophetic', 'normal'], required: true },
  themes: [String], // e.g., ['flying', 'water', 'animals', 'people']
  emotions: [String], // e.g., ['joy', 'fear', 'confusion', 'love']
  lucidityLevel: { type: Number, min: 0, max: 10, default: 0 },
  vividness: { type: Number, min: 1, max: 10, required: true },
  interpretation: String,
  symbols: [String],
  isRecurring: { type: Boolean, default: false },
  recurringThemeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Dream' },
  isPublic: { type: Boolean, default: false },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Dream', dreamSchema);