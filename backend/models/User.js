const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dreamJournalSettings: {
    reminderTime: { type: String, default: '08:00' },
    enableNotifications: { type: Boolean, default: true },
    privacyLevel: { type: String, enum: ['private', 'friends', 'public'], default: 'private' },
    favoriteThemes: [String]
  },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);