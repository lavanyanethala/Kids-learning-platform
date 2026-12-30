const express = require('express');
const router = express.Router();
const ParentSettings = require('../models/ParentSettings');

// GET /api/parent
router.get('/', async (req, res) => {
  try {
    let settings = await ParentSettings.findOne({ key: 'default' });
    if (!settings) {
      settings = await ParentSettings.create({ key: 'default' });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    console.error('GET /api/parent error:', error);
    res.status(500).json({ success: false, message: 'Failed to load parent settings' });
  }
});

// PUT /api/parent
router.put('/', async (req, res) => {
  try {
    const { screenTimeLimitMinutes, pin, safeModeEnabled, autoPlayVideos } = req.body;
    const update = {};
    if (typeof screenTimeLimitMinutes === 'number') {
      update.screenTimeLimitMinutes = Math.max(5, Math.min(180, screenTimeLimitMinutes));
    }
    if (typeof pin === 'string' && pin.trim().length >= 4) {
      update.pin = pin.trim();
    }
    if (typeof safeModeEnabled === 'boolean') {
      update.safeModeEnabled = safeModeEnabled;
    }
    if (typeof autoPlayVideos === 'boolean') {
      update.autoPlayVideos = autoPlayVideos;
    }

    const settings = await ParentSettings.findOneAndUpdate(
      { key: 'default' },
      { $set: update },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: settings });
  } catch (error) {
    console.error('PUT /api/parent error:', error);
    res.status(500).json({ success: false, message: 'Failed to update parent settings' });
  }
});

module.exports = router;
