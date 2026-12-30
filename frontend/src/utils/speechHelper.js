let currentAudio = null;

export function stopSpeaking() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserTTS(text, lang = 'en', onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  const langMap = {
    en: 'en-US',
    te: 'te-IN',
    hi: 'hi-IN',
  };
  utterance.lang = langMap[lang] || 'en-US';
  utterance.rate = lang === 'en' ? 0.94 : 0.9;
  utterance.pitch = 1.08;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const exactMatch = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
    if (exactMatch) {
      utterance.voice = exactMatch;
    }
  }

  utterance.onend = () => {
    if (onEnd) onEnd();
  };
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Speaks text in English, Telugu, or Hindi.
 * Uses backend /api/tts for Telugu ('te') and Hindi ('hi') for crisp native pronunciation,
 * with automatic browser speechSynthesis fallback.
 */
export function speakText(text, lang = 'en', options = {}) {
  const { onEnd } = options;
  if (!text) {
    if (onEnd) onEnd();
    return;
  }

  stopSpeaking();

  const cleanText = String(text).trim();
  const normalizedLang = ['en', 'te', 'hi'].includes(lang) ? lang : 'en';

  if (normalizedLang === 'te' || normalizedLang === 'hi') {
    const url = `/api/tts?text=${encodeURIComponent(cleanText.slice(0, 200))}&lang=${normalizedLang}`;
    const audio = new Audio(url);
    currentAudio = audio;

    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      if (onEnd) onEnd();
    };

    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      speakWithBrowserTTS(cleanText, normalizedLang, onEnd);
    };

    audio.play().catch(() => {
      if (currentAudio === audio) currentAudio = null;
      speakWithBrowserTTS(cleanText, normalizedLang, onEnd);
    });
    return;
  }

  speakWithBrowserTTS(cleanText, 'en', onEnd);
}
