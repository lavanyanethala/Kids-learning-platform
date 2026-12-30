const express = require('express');
const router = express.Router();

const SUPPORTED_LANGS = new Set(['en', 'te', 'hi']);

// GET /api/tts?text=...&lang=te|hi|en
router.get('/', async (req, res) => {
  const text = (req.query.text || '').toString().trim();
  const lang = (req.query.lang || 'en').toString().trim().toLowerCase();

  if (!text) {
    return res.status(400).json({ success: false, message: 'Missing text parameter' });
  }

  const targetLang = SUPPORTED_LANGS.has(lang) ? lang : 'en';
  const truncated = text.slice(0, 200);
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
    truncated
  )}&tl=${targetLang}&client=tw-ob`;

  try {
    const response = await fetch(ttsUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
    });

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: `Upstream TTS returned ${response.status}`,
      });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': buffer.length,
      'Cache-Control': 'public, max-age=86400',
    });
    return res.send(buffer);
  } catch (error) {
    console.error('TTS fetch error:', error.message);
    return res.status(502).json({
      success: false,
      message: 'TTS service unavailable, use browser fallback',
    });
  }
});

module.exports = router;
