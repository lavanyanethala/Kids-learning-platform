const mongoose = require('mongoose');

const parentSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'default' },
    screenTimeLimitMinutes: { type: Number, default: 30, min: 5, max: 180 },
    pin: { type: String, default: '1234' },
    safeModeEnabled: { type: Boolean, default: true },
    autoPlayVideos: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ParentSettings', parentSettingsSchema);
