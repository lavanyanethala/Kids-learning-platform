import React, { useState, useEffect, useRef } from 'react';
import { ThemeProvider, CssBaseline, Box, Typography, Container } from '@mui/material';
import { translations } from './utils/translations';
import theme from './theme';
import Navbar from './components/Navbar';
import AnimatedHeroSection from './components/AnimatedHeroSection';
import AgeSelector from './components/AgeSelector';
import CategoryTabs from './components/CategoryTabs';
import AlphabetLearner from './components/AlphabetLearner';
import PictureSpellingGame from './components/PictureSpellingGame';
import KidsDrawingPad from './components/KidsDrawingPad';
import KidsStories from './components/KidsStories';
import KidsGames from './components/KidsGames';
import MediaLibrarySection from './components/MediaLibrarySection';
import VideoPlayerModal from './components/VideoPlayerModal';
import PoemReaderModal from './components/PoemReaderModal';
import ScreenTimeWarningModal from './components/ScreenTimeWarningModal';
import ParentGateModal from './components/ParentGateModal';
import ParentDashboard from './components/ParentDashboard';

export default function App() {
  const [language, setLanguage] = useState('en');
  const [selectedAge, setSelectedAge] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [stars, setStars] = useState(10);

  const [contentList, setContentList] = useState([]);
  const [parentSettings, setParentSettings] = useState({
    screenTimeLimitMinutes: 30,
    pin: '1234',
  });

  // Screen time tracking
  const [elapsedMinutes, setElapsedMinutes] = useState(0);
  const [screenTimeModalOpen, setScreenTimeModalOpen] = useState(false);

  // Modals
  const [videoItem, setVideoItem] = useState(null);
  const [poemItem, setPoemItem] = useState(null);
  const [parentGateOpen, setParentGateOpen] = useState(false);
  const [parentDashOpen, setParentDashOpen] = useState(false);

  const mainSectionRef = useRef(null);

  const fetchContent = async () => {
    try {
      const res = await fetch('/api/content');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setContentList(json.data);
      }
    } catch (err) {
      console.error('Failed to load content:', err);
    }
  };

  const fetchParentSettings = async () => {
    try {
      const res = await fetch('/api/parent');
      const json = await res.json();
      if (json.success && json.data) {
        setParentSettings(json.data);
      }
    } catch (err) {
      console.error('Failed to load parent settings:', err);
    }
  };

  useEffect(() => {
    fetchContent();
    fetchParentSettings();
  }, []);

  // Increment elapsed screen time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedMinutes((prev) => {
        const next = prev + 1;
        if (next >= (parentSettings.screenTimeLimitMinutes || 30)) {
          setScreenTimeModalOpen(true);
        }
        return next;
      });
    }, 60000);
    return () => clearInterval(timer);
  }, [parentSettings.screenTimeLimitMinutes]);

  const remainingMinutes = Math.max(
    0,
    (parentSettings.screenTimeLimitMinutes || 30) - elapsedMinutes
  );

  const handleEarnStar = (count = 1) => {
    setStars((s) => s + count);
  };

  const handleQuickNavigate = (category) => {
    setActiveCategory(category);
    setTimeout(() => {
      mainSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleSaveSettings = async (updates) => {
    const res = await fetch('/api/parent', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const json = await res.json();
    if (json.success && json.data) {
      setParentSettings(json.data);
    }
  };

  const handleAddContent = async (payload) => {
    const res = await fetch('/api/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (json.success && json.data) {
      setContentList((prev) => [json.data, ...prev]);
    }
  };

  const handleDeleteContent = async (id) => {
    const res = await fetch(`/api/content/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (json.success) {
      setContentList((prev) => prev.filter((item) => item._id !== id));
    }
  };

  // Filter media items strictly by active language (no cross-language mixing)
  const filteredMedia = contentList.filter((item) => {
    const matchesAge =
      selectedAge === 'all' || item.ageGroup === 'all' || item.ageGroup === selectedAge;
    const matchesType =
      ['poem', 'song', 'video'].includes(activeCategory)
        ? item.type === activeCategory
        : true;
    const matchesLang = item.language === language;
    return matchesAge && matchesType && matchesLang;
  });

  const showAll = activeCategory === 'all';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', pb: 6 }}>
        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          stars={stars}
          remainingMinutes={remainingMinutes}
          onOpenParentGate={() => setParentGateOpen(true)}
        />

        <AnimatedHeroSection
          language={language}
          onQuickNavigate={handleQuickNavigate}
        />

        <AgeSelector
          language={language}
          selectedAge={selectedAge}
          onSelectAge={setSelectedAge}
        />

        <Box ref={mainSectionRef}>
          <CategoryTabs
            language={language}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </Box>

        {(showAll || activeCategory === 'alphabet') && (
          <AlphabetLearner language={language} onEarnStar={handleEarnStar} />
        )}

        {(showAll || activeCategory === 'spelling') && (
          <PictureSpellingGame language={language} onEarnStar={handleEarnStar} />
        )}

        {(showAll || activeCategory === 'drawing') && (
          <KidsDrawingPad language={language} onEarnStar={handleEarnStar} />
        )}

        {(showAll || activeCategory === 'stories') && (
          <KidsStories language={language} onEarnStar={handleEarnStar} />
        )}

        {(showAll || activeCategory === 'games') && (
          <KidsGames language={language} onEarnStar={handleEarnStar} />
        )}

        {(showAll || ['poem', 'song', 'video'].includes(activeCategory)) && (
          <MediaLibrarySection
            language={language}
            items={filteredMedia}
            onWatchVideo={(item) => setVideoItem(item)}
            onReadPoem={(item) => setPoemItem(item)}
          />
        )}

        {/* Footer */}
        <Container maxWidth="lg" sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>
            {(translations[language] || translations.en).footerText}
          </Typography>
        </Container>

        {/* Modals */}
        <VideoPlayerModal
          open={Boolean(videoItem)}
          item={videoItem}
          language={language}
          onClose={() => setVideoItem(null)}
        />

        <PoemReaderModal
          open={Boolean(poemItem)}
          item={poemItem}
          language={language}
          onClose={() => setPoemItem(null)}
        />

        <ScreenTimeWarningModal
          open={screenTimeModalOpen}
          language={language}
          onExtend={() => {
            setParentSettings((prev) => ({
              ...prev,
              screenTimeLimitMinutes: (prev.screenTimeLimitMinutes || 30) + 15,
            }));
            setScreenTimeModalOpen(false);
          }}
          onClose={() => setScreenTimeModalOpen(false)}
        />

        <ParentGateModal
          open={parentGateOpen}
          language={language}
          pin={parentSettings.pin}
          onSuccess={() => {
            setParentGateOpen(false);
            setParentDashOpen(true);
          }}
          onClose={() => setParentGateOpen(false)}
        />

        <ParentDashboard
          open={parentDashOpen}
          language={language}
          settings={parentSettings}
          contentList={contentList}
          onSaveSettings={handleSaveSettings}
          onAddContent={handleAddContent}
          onDeleteContent={handleDeleteContent}
          onClose={() => setParentDashOpen(false)}
        />
      </Box>
    </ThemeProvider>
  );
}
