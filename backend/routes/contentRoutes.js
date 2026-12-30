const express = require('express');
const router = express.Router();
const Content = require('../models/Content');

// GET /api/content - filter by type, language, ageGroup
router.get('/', async (req, res) => {
  try {
    const { type, language, ageGroup } = req.query;
    const filter = {};
    if (type && type !== 'all') filter.type = type;
    if (language && language !== 'all') filter.language = language;
    if (ageGroup && ageGroup !== 'all') {
      filter.$or = [{ ageGroup }, { ageGroup: 'all' }];
    }

    const items = await Content.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) {
    console.error('GET /api/content error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch content' });
  }
});

// POST /api/content - add safe video/poem/song
router.post('/', async (req, res) => {
  try {
    const { title, type, language, ageGroup, description, youtubeId, lyrics, emoji, color, duration } = req.body;
    if (!title || !type) {
      return res.status(400).json({ success: false, message: 'Title and type are required' });
    }

    const created = await Content.create({
      title: title.trim(),
      type,
      language: language || 'en',
      ageGroup: ageGroup || 'all',
      description: description || '',
      youtubeId: youtubeId || '',
      lyrics: lyrics || '',
      emoji: emoji || (type === 'video' ? '📺' : type === 'song' ? '🎵' : '📖'),
      color: color || '#E8F5E9',
      duration: duration || '2 min',
      isCustom: true,
    });

    res.status(201).json({ success: true, data: created });
  } catch (error) {
    console.error('POST /api/content error:', error);
    res.status(500).json({ success: false, message: 'Failed to add content' });
  }
});

// DELETE /api/content/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Content.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }
    res.json({ success: true, message: 'Content deleted' });
  } catch (error) {
    console.error('DELETE /api/content/:id error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete content' });
  }
});

module.exports = router;
