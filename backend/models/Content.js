const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['poem', 'song', 'video'],
      required: true,
    },
    language: {
      type: String,
      enum: ['en', 'te', 'hi'],
      required: true,
      default: 'en',
    },
    ageGroup: {
      type: String,
      enum: ['0-1', '1-2', '2-3', '3-4', '4-5+', 'all'],
      default: 'all',
    },
    description: { type: String, default: '' },
    youtubeId: { type: String, default: '' },
    lyrics: { type: String, default: '' },
    emoji: { type: String, default: '🌟' },
    color: { type: String, default: '#FFE5EC' },
    duration: { type: String, default: '2 min' },
    isCustom: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Content', contentSchema);
