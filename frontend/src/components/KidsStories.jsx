import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Card,
  CardActionArea,
  Chip,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBookOpen,
  faVolumeHigh,
  faWandMagicSparkles,
  faStop,
  faArrowLeft,
  faArrowRight,
  faStar,
} from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText, stopSpeaking } from '../utils/speechHelper';

const STORIES = [
  {
    id: 'lion-mouse',
    emoji: '🦁🐭',
    color: '#FFF3CD',
    title: {
      en: 'The Lion and the Mouse',
      te: 'సింహం మరియు ఎలుక',
      hi: 'शेर और चूहा',
    },
    pages: {
      en: [
        { art: '🦁💤🌳', text: 'One sunny afternoon, a mighty lion was sleeping peacefully under a shady tree.' },
        { art: '🐭🏃‍♂️💨', text: 'A tiny playful mouse accidentally ran across the lion’s nose and woke him up!' },
        { art: '🦁🙏🐭', text: 'The mouse said, "Please forgive me! One day I will help you too." The kind lion let him go.' },
        { art: '🕸️🦁✂️🐭', text: 'Later, the lion got caught in a hunter’s net. The little mouse chewed the ropes and set him free!' },
      ],
      te: [
        { art: '🦁💤🌳', text: 'ఒక ఎండ రోజున, ఒక బలమైన సింహం చెట్టు నీడలో ప్రశాంతంగా నిద్రపోతోంది.' },
        { art: '🐭🏃‍♂️💨', text: 'ఒక చిట్టి ఎలుక ఆడుకుంటూ పొరపాటున సింహం ముక్కుపై నుండి పరిగెత్తింది.' },
        { art: '🦁🙏🐭', text: 'ఎలుక "దయచేసి నన్ను వదిలేయండి! ఒక రోజు నేను మీకు సహాయం చేస్తాను" అని అంది. సింహం వదిలేసింది.' },
        { art: '🕸️🦁✂️🐭', text: 'తర్వాత సింహం వేటగాడి వలలో చిక్కుకుంది. చిట్టి ఎలుక తన పళ్లతో వలను కొరికి సింహాన్ని కాపాడింది!' },
      ],
      hi: [
        { art: '🦁💤🌳', text: 'एक दोपहर, एक ताकतवर शेर पेड़ की छाया में आराम से सो रहा था।' },
        { art: '🐭🏃‍♂️💨', text: 'एक नन्हा चूहा खेलते-खेलते गलती से शेर की नाक पर दौड़ गया और शेर जाग गया!' },
        { art: '🦁🙏🐭', text: 'चूहे ने कहा, "मुझे माफ़ कर दें! एक दिन मैं भी आपकी मदद करूँगा।" दयालु शेर ने उसे जाने दिया।' },
        { art: '🕸️🦁✂️🐭', text: 'कुछ दिन बाद शेर शिकारी के जाल में फँस गया। नन्हे चूहे ने जाल काटकर शेर को आज़ाद कर दिया!' },
      ],
    },
    moral: {
      en: 'No act of kindness, no matter how small, is ever wasted!',
      te: 'చిన్న సహాయం కూడా ఎప్పుడూ వృథా కాదు; దయ ఎప్పుడూ గెలుస్తుంది!',
      hi: 'दयालुता का कोई भी छोटा काम कभी व्यर्थ नहीं जाता!',
    },
  },
  {
    id: 'thirsty-crow',
    emoji: '🐦‍⬛🏺',
    color: '#E0F7FA',
    title: {
      en: 'The Thirsty Crow',
      te: 'దాహంతో ఉన్న కాకి',
      hi: 'प्यासा कौआ',
    },
    pages: {
      en: [
        { art: '☀️🐦‍⬛💦', text: 'On a hot summer day, a thirsty crow flew everywhere looking for cool water.' },
        { art: '🏺👀💧', text: 'He found a pitcher with very little water at the bottom. His beak could not reach it!' },
        { art: '🪨🪨🏺', text: 'The clever crow picked up small pebbles one by one and dropped them into the pitcher.' },
        { art: '💧⬆️😊', text: 'Slowly the water rose to the top! The crow drank happily and flew away.' },
      ],
      te: [
        { art: '☀️🐦‍⬛💦', text: 'ఒక వేసవి రోజున, దాహంతో ఉన్న కాకి నీటి కోసం అంతటా వెతికింది.' },
        { art: '🏺👀💧', text: 'దానికి ఒక కుండ కనిపించింది, కానీ అడుగున చాలా తక్కువ నీరు ఉంది. ముక్కు అందలేదు!' },
        { art: '🪨🪨🏺', text: 'తెలివైన కాకి చిన్న చిన్న రాళ్లను తెచ్చి కుండలో ఒక్కొక్కటిగా వేసింది.' },
        { art: '💧⬆️😊', text: 'నీరు పైకి వచ్చింది! కాకి సంతోషంగా నీరు తాగి ఎగిరిపోయింది.' },
      ],
      hi: [
        { art: '☀️🐦‍⬛💦', text: 'गर्मी के एक दिन, एक प्यासा कौआ पानी की तलाश में इधर-उधर उड़ रहा था।' },
        { art: '🏺👀💧', text: 'उसे एक घड़ा मिला जिसमें पानी बहुत नीचे था। उसकी चोंच वहाँ तक नहीं पहुँच सकी!' },
        { art: '🪨🪨🏺', text: 'बुद्धिमान कौए ने छोटे-छोटे कंकड़ उठाए और एक-एक करके घड़े में डाले।' },
        { art: '💧⬆️😊', text: 'धीरे-धीरे पानी ऊपर आ गया! कौए ने खुशी से पानी पिया और उड़ गया।' },
      ],
    },
    moral: {
      en: 'Where there is a will, there is a way! Clever thinking solves big problems.',
      te: 'ఆలోచన మరియు పట్టుదల ఉంటే ఏ సమస్యనైనా పరిష్కరించవచ్చు!',
      hi: 'जहाँ चाह वहाँ राह! सूझबूझ से हर मुश्किल हल हो जाती है।',
    },
  },
  {
    id: 'tortoise-hare',
    emoji: '🐢🐇',
    color: '#E8F5E9',
    title: {
      en: 'The Tortoise and the Hare',
      te: 'తాబేలు మరియు కుందేలు',
      hi: 'कछुआ और खरगोश',
    },
    pages: {
      en: [
        { art: '🐇💨🐢', text: 'A fast hare laughed at a slow tortoise and challenged him to a forest race.' },
        { art: '🏁🌳🐢', text: 'The hare ran far ahead and decided to take a nap under a cozy tree.' },
        { art: '🐢👣👣', text: 'The tortoise never stopped. Step by step, he kept walking steadily toward the finish line.' },
        { art: '🏆🐢🎉', text: 'When the hare woke up, the tortoise had already won the race! Everyone cheered!' },
      ],
      te: [
        { art: '🐇💨🐢', text: 'వేగంగా పరిగెత్తే కుందేలు నెమ్మదిగా నడిచే తాబేలును చూసి పందెం వేసింది.' },
        { art: '🏁🌳🐢', text: 'కుందేలు చాలా దూరం పరిగెత్తి, ఒక చెట్టు కింద నిద్రపోయింది.' },
        { art: '🐢👣👣', text: 'తాబేలు మాత్రం ఆగకుండా నిరంతరం అడుగులో అడుగు వేస్తూ ముందుకు సాగింది.' },
        { art: '🏆🐢🎉', text: 'కుందేలు లేచేసరికి తాబేలు గెలిచింది! అందరూ చప్పట్లు కొట్టారు!' },
      ],
      hi: [
        { art: '🐇💨🐢', text: 'एक तेज़ खरगोश ने धीमे कछुए का मज़ाक उड़ाया और दौड़ की चुनौती दी।' },
        { art: '🏁🌳🐢', text: 'खरगोश बहुत आगे निकल गया और एक पेड़ के नीचे आराम से सो गया।' },
        { art: '🐢👣👣', text: 'कछुआ रुका नहीं। वह धीरे-धीरे लेकिन लगातार लक्ष्य की ओर चलता रहा।' },
        { art: '🏆🐢🎉', text: 'जब खरगोश जागा, तब तक कछुआ दौड़ जीत चुका था! सबने तालियाँ बजाईं!' },
      ],
    },
    moral: {
      en: 'Slow and steady wins the race!',
      te: 'నిదానమే ప్రధానం — నిరంతర ప్రయత్నం విజయాన్ని ఇస్తుంది!',
      hi: 'धीमी लेकिन लगातार मेहनत हमेशा जीत दिलाती है!',
    },
  },
];

export default function KidsStories({ language, onEarnStar }) {
  const t = translations[language] || translations.en;
  const [storyIdx, setStoryIdx] = useState(0);
  const [pageIdx, setPageIdx] = useState(0);
  const [autoReading, setAutoReading] = useState(false);
  const autoRef = useRef(false);

  const story = STORIES[storyIdx];
  const pages = story.pages[language] || story.pages.en;
  const currentPage = pages[pageIdx] || pages[0];
  const isLastPage = pageIdx === pages.length - 1;

  useEffect(() => {
    return () => {
      autoRef.current = false;
      stopSpeaking();
    };
  }, []);

  const handleSelectStory = (idx) => {
    autoRef.current = false;
    setAutoReading(false);
    stopSpeaking();
    setStoryIdx(idx);
    setPageIdx(0);
  };

  const handleReadAloud = () => {
    autoRef.current = false;
    setAutoReading(false);
    speakText(currentPage.text, language);
  };

  const readPageRecursive = (idx) => {
    if (!autoRef.current) return;
    const p = pages[idx];
    if (!p) {
      autoRef.current = false;
      setAutoReading(false);
      return;
    }
    setPageIdx(idx);
    speakText(p.text, language, {
      onEnd: () => {
        if (!autoRef.current) return;
        if (idx + 1 < pages.length) {
          setTimeout(() => readPageRecursive(idx + 1), 600);
        } else {
          autoRef.current = false;
          setAutoReading(false);
          confetti({ particleCount: 50, spread: 70, origin: { y: 0.65 } });
          if (onEarnStar) onEarnStar(2);
        }
      },
    });
  };

  const handleToggleAutoRead = () => {
    if (autoReading) {
      autoRef.current = false;
      setAutoReading(false);
      stopSpeaking();
    } else {
      autoRef.current = true;
      setAutoReading(true);
      readPageRecursive(pageIdx);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 4 },
          borderRadius: '28px',
          backgroundColor: '#FFFFFF',
          border: '3px solid #FFE5EC',
          boxShadow: '0 10px 30px rgba(45, 49, 66, 0.06)',
        }}
      >
        <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5, display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <FontAwesomeIcon icon={faBookOpen} style={{ color: '#FF6B9D' }} />
          <span>{t.storiesTitle}</span>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 3 }}>
          {t.storiesSubtitle}
        </Typography>

        {/* Story Picker */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            mb: 3,
          }}
        >
          {STORIES.map((s, idx) => (
            <Card
              key={s.id}
              sx={{
                backgroundColor: s.color,
                border: storyIdx === idx ? '3px solid #FF6B9D' : '2px solid #FFFFFF',
              }}
            >
              <CardActionArea onClick={() => handleSelectStory(idx)} sx={{ p: 2, textAlign: 'center' }}>
                <Typography sx={{ fontSize: '2.2rem' }}>{s.emoji}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2D3142' }}>
                  {s.title[language] || s.title.en}
                </Typography>
              </CardActionArea>
            </Card>
          ))}
        </Box>

        {/* Story Book Reader */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #FFFDF7 0%, #FFF5F8 100%)',
            borderRadius: '24px',
            p: { xs: 2.5, md: 4 },
            border: '2px solid #FFE5EC',
            textAlign: 'center',
          }}
        >
          <Chip
            label={`${pageIdx + 1} / ${pages.length}`}
            sx={{ mb: 2, backgroundColor: '#FFFFFF', fontWeight: 700, color: '#FF477E' }}
          />
          <Typography sx={{ fontSize: { xs: '3.5rem', md: '4.5rem' }, my: 1 }}>
            {currentPage.art}
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: '#2D3142',
              maxWidth: 680,
              mx: 'auto',
              my: 2,
              lineHeight: 1.6,
              fontWeight: 600,
            }}
          >
            {currentPage.text}
          </Typography>

          {/* Voice Controls */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5, my: 2.5 }}>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<FontAwesomeIcon icon={faVolumeHigh} />}
              onClick={handleReadAloud}
            >
              {t.readAloud}
            </Button>
            <Button
              variant="contained"
              color={autoReading ? 'error' : 'primary'}
              startIcon={<FontAwesomeIcon icon={autoReading ? faStop : faWandMagicSparkles} />}
              onClick={handleToggleAutoRead}
            >
              {autoReading ? t.stopReading : t.autoRead}
            </Button>
          </Box>

          {/* Page Navigation */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
            <Button
              variant="outlined"
              startIcon={<FontAwesomeIcon icon={faArrowLeft} />}
              disabled={pageIdx === 0}
              onClick={() => {
                stopSpeaking();
                setPageIdx((p) => Math.max(0, p - 1));
              }}
            >
              {t.prevPage}
            </Button>
            <Button
              variant="contained"
              endIcon={<FontAwesomeIcon icon={faArrowRight} />}
              disabled={isLastPage}
              onClick={() => {
                stopSpeaking();
                const next = Math.min(pages.length - 1, pageIdx + 1);
                setPageIdx(next);
                if (next === pages.length - 1 && onEarnStar) {
                  onEarnStar(2);
                  confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
                }
              }}
              sx={{ backgroundColor: '#6C63FF', color: '#FFFFFF' }}
            >
              {t.nextPage}
            </Button>
          </Box>

          {/* Moral of the Story */}
          {isLastPage && (
            <Box
              sx={{
                mt: 3,
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: '#FFF8E1',
                border: '2px solid #FFE082',
                maxWidth: 640,
                mx: 'auto',
              }}
            >
              <Typography variant="subtitle2" sx={{ color: '#B27B00', fontWeight: 800, mb: 0.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8 }}>
                <FontAwesomeIcon icon={faStar} style={{ color: '#FFB703' }} />
                <span>{t.moralLabel}</span>
              </Typography>
              <Typography variant="h6" sx={{ color: '#2D3142', fontWeight: 700 }}>
                {story.moral[language] || story.moral.en}
              </Typography>
            </Box>
          )}
        </Box>
      </Paper>
    </Container>
  );
}
