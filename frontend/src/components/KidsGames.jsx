import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Paper,
  Button,
  Card,
  CardActionArea,
  Chip,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGamepad,
  faBrain,
  faCalculator,
  faShapes,
  faRotate,
  faVolumeHigh,
} from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText } from '../utils/speechHelper';

const MEMORY_EMOJIS = ['🐶', '🐱', '🦁', '🐼', '🍎', '🌟'];

function createMemoryDeck() {
  const deck = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS].map((emoji, idx) => ({
    id: idx,
    emoji,
    flipped: false,
    matched: false,
  }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

const COUNTING_OBJECTS = ['🍎', '⭐', '🦋', '🎈', '🐥', '🍓'];

function createCountingQuestion() {
  const count = Math.floor(Math.random() * 8) + 2;
  const emoji = COUNTING_OBJECTS[Math.floor(Math.random() * COUNTING_OBJECTS.length)];
  const optionsSet = new Set([count]);
  while (optionsSet.size < 4) {
    const candidate = Math.max(1, Math.min(10, count + Math.floor(Math.random() * 5) - 2));
    optionsSet.add(candidate);
  }
  return {
    count,
    emoji,
    options: Array.from(optionsSet).sort((a, b) => a - b),
  };
}

const COLOR_SHAPES = [
  { id: 'red-circle', name: 'Red Circle', te: 'ఎర్రని వృత్తం', hi: 'लाल गोला', color: '#FF4D6D', shape: 'circle' },
  { id: 'blue-square', name: 'Blue Square', te: 'నీలం చతురస్రం', hi: 'नीला चौकोर', color: '#118AB2', shape: 'square' },
  { id: 'yellow-star', name: 'Yellow Star', te: 'పసుపు నక్షత్రం', hi: 'पीला तारा', color: '#FFB703', shape: 'star' },
  { id: 'green-triangle', name: 'Green Triangle', te: 'ఆకుపచ్చ త్రిభుజం', hi: 'हरा त्रिकोण', color: '#06D6A0', shape: 'triangle' },
];

const GAME_TEXT = {
  en: {
    tabMemory: '🧠 Memory Match',
    tabCounting: '🔢 Visual Counting & Math',
    tabShapes: '🎨 Color & Shape Finder',
    moves: 'Moves',
    newGame: 'New Game 🔄',
    matchWin: 'Yay! You matched all pairs!',
    howMany: (emoji) => `How many ${emoji} do you see?`,
    countRight: (n) => `Awesome! ${n} is right!`,
    countTry: 'Try counting again!',
    findLabel: 'Find',
    shapeWin: (name) => `Awesome! ${name}`,
    shapeTry: 'Oops, try another one!',
  },
  te: {
    tabMemory: '🧠 మెమరీ మ్యాచ్',
    tabCounting: '🔢 లెక్కింపు & గణితం',
    tabShapes: '🎨 రంగు & ఆకారం',
    moves: 'అడుగులు',
    newGame: 'కొత్త ఆట 🔄',
    matchWin: 'శభాష్! మీరు అన్ని జతలను కలిపారు!',
    howMany: (emoji) => `ఇక్కడ ఎన్ని ${emoji} ఉన్నాయి?`,
    countRight: (n) => `శభాష్! ${n} సరైన సమాధానం!`,
    countTry: 'మళ్లీ జాగ్రత్తగా లెక్కించండి!',
    findLabel: 'కనుగొనండి',
    shapeWin: (name) => `అద్భుతం! ${name}`,
    shapeTry: 'మరో దాన్ని ప్రయత్నించండి!',
  },
  hi: {
    tabMemory: '🧠 मेमोरी मैच',
    tabCounting: '🔢 गिनती और गणित',
    tabShapes: '🎨 रंग और आकार',
    moves: 'चालें',
    newGame: 'नया खेल 🔄',
    matchWin: 'शाबाश! आपने सभी जोड़ियाँ मिला दीं!',
    howMany: (emoji) => `यहाँ कितने ${emoji} हैं?`,
    countRight: (n) => `बहुत बढ़िया! ${n} बिल्कुल सही है!`,
    countTry: 'फिर से ध्यान से गिनें!',
    findLabel: 'खोजें',
    shapeWin: (name) => `शाबाश! ${name}`,
    shapeTry: 'दूसरा वाला आज़माएँ!',
  },
};

export default function KidsGames({ language, onEarnStar }) {
  const t = translations[language] || translations.en;
  const gt = GAME_TEXT[language] || GAME_TEXT.en;
  const [gameTab, setGameTab] = useState(0);

  const [deck, setDeck] = useState(createMemoryDeck);
  const [selectedIds, setSelectedIds] = useState([]);
  const [moves, setMoves] = useState(0);

  const [countQ, setCountQ] = useState(createCountingQuestion);
  const [countStatus, setCountStatus] = useState('');

  const [targetShapeIdx, setTargetShapeIdx] = useState(0);
  const [shapeFeedback, setShapeFeedback] = useState('');

  const handleCardFlip = (card) => {
    if (card.flipped || card.matched || selectedIds.length === 2) return;
    const nextDeck = deck.map((c) => (c.id === card.id ? { ...c, flipped: true } : c));
    const nextSelected = [...selectedIds, card.id];
    setDeck(nextDeck);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextSelected;
      const firstCard = nextDeck.find((c) => c.id === firstId);
      const secondCard = nextDeck.find((c) => c.id === secondId);

      if (firstCard.emoji === secondCard.emoji) {
        setTimeout(() => {
          setDeck((prev) => {
            const updated = prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, matched: true } : c
            );
            if (updated.every((c) => c.matched)) {
              confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
              if (onEarnStar) onEarnStar(3);
              speakText(gt.matchWin, language);
            }
            return updated;
          });
          setSelectedIds([]);
        }, 350);
      } else {
        setTimeout(() => {
          setDeck((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, flipped: false } : c
            )
          );
          setSelectedIds([]);
        }, 700);
      }
    }
  };

  const handleCountAnswer = (opt) => {
    if (opt === countQ.count) {
      setCountStatus('correct');
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } });
      if (onEarnStar) onEarnStar(2);
      speakText(gt.countRight(countQ.count), language);
      setTimeout(() => {
        setCountQ(createCountingQuestion());
        setCountStatus('');
      }, 950);
    } else {
      setCountStatus('try');
      speakText(gt.countTry, language);
    }
  };

  const targetShape = COLOR_SHAPES[targetShapeIdx];
  const promptShapeName =
    language === 'te' ? targetShape.te : language === 'hi' ? targetShape.hi : targetShape.name;

  const handleShapePick = (item) => {
    if (item.id === targetShape.id) {
      setShapeFeedback('🎉');
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } });
      if (onEarnStar) onEarnStar(2);
      speakText(gt.shapeWin(promptShapeName), language);
      setTimeout(() => {
        setTargetShapeIdx((prev) => (prev + 1) % COLOR_SHAPES.length);
        setShapeFeedback('');
      }, 900);
    } else {
      setShapeFeedback('🤔');
      speakText(gt.shapeTry, language);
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
          border: '3px solid #E8F5E9',
          boxShadow: '0 10px 30px rgba(45, 49, 66, 0.06)',
        }}
      >
        <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5, display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <FontAwesomeIcon icon={faGamepad} style={{ color: '#4ECDC4' }} />
          <span>{t.gamesTitle}</span>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 2.5 }}>
          {t.gamesSubtitle}
        </Typography>

        <Tabs
          value={gameTab}
          onChange={(_, v) => setGameTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 3,
            '& .MuiTab-root': {
              fontFamily: "'Fredoka', sans-serif",
              fontWeight: 700,
              borderRadius: '999px',
              mr: 1,
            },
            '& .Mui-selected': {
              backgroundColor: '#E0F7FA',
              color: '#00796B !important',
            },
            '& .MuiTabs-indicator': { display: 'none' },
          }}
        >
          <Tab icon={<FontAwesomeIcon icon={faBrain} />} iconPosition="start" label={gt.tabMemory} />
          <Tab icon={<FontAwesomeIcon icon={faCalculator} />} iconPosition="start" label={gt.tabCounting} />
          <Tab icon={<FontAwesomeIcon icon={faShapes} />} iconPosition="start" label={gt.tabShapes} />
        </Tabs>

        {gameTab === 0 && (
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2, alignItems: 'center' }}>
              <Chip label={`${gt.moves}: ${moves}`} sx={{ backgroundColor: '#FFF3CD', fontWeight: 700 }} />
              <Button
                size="small"
                variant="outlined"
                startIcon={<FontAwesomeIcon icon={faRotate} />}
                onClick={() => {
                  setDeck(createMemoryDeck());
                  setSelectedIds([]);
                  setMoves(0);
                }}
              >
                {gt.newGame}
              </Button>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(65px, 110px))',
                justifyContent: 'center',
                gap: 1.5,
              }}
            >
              {deck.map((card) => (
                <Card
                  key={card.id}
                  sx={{
                    height: { xs: 76, sm: 96 },
                    backgroundColor: card.flipped || card.matched ? '#FFF8E1' : '#6C63FF',
                    border: card.matched ? '3px solid #06D6A0' : '2px solid #FFFFFF',
                  }}
                >
                  <CardActionArea
                    onClick={() => handleCardFlip(card)}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography sx={{ fontSize: '2.4rem' }}>
                      {card.flipped || card.matched ? card.emoji : '❓'}
                    </Typography>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Box>
        )}

        {gameTab === 1 && (
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h5" sx={{ mb: 2, color: '#2D3142' }}>
              {gt.howMany(countQ.emoji)}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 1.5,
                maxWidth: 460,
                mx: 'auto',
                p: 3,
                borderRadius: '24px',
                backgroundColor: '#FFFDF7',
                border: '2px dashed #FFB703',
                mb: 3,
              }}
            >
              {Array.from({ length: countQ.count }).map((_, i) => (
                <Typography key={i} sx={{ fontSize: '2.8rem' }}>
                  {countQ.emoji}
                </Typography>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              {countQ.options.map((opt) => (
                <Button
                  key={opt}
                  variant="contained"
                  onClick={() => handleCountAnswer(opt)}
                  sx={{
                    minWidth: 72,
                    height: 64,
                    fontSize: '1.6rem',
                    backgroundColor: '#4ECDC4',
                    color: '#FFFFFF',
                  }}
                >
                  {opt}
                </Button>
              ))}
            </Box>
            {countStatus === 'correct' && (
              <Typography variant="h6" sx={{ mt: 2, color: '#05B384', fontWeight: 700 }}>
                🎉 {gt.countRight(countQ.count)}
              </Typography>
            )}
            {countStatus === 'try' && (
              <Typography variant="body1" sx={{ mt: 2, color: '#FF4D6D', fontWeight: 700 }}>
                {gt.countTry} 😊
              </Typography>
            )}
          </Box>
        )}

        {gameTab === 2 && (
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Typography variant="h5" sx={{ color: '#2D3142' }}>
                {gt.findLabel}: <strong>{promptShapeName}</strong> {shapeFeedback}
              </Typography>
              <Button
                size="small"
                variant="outlined"
                onClick={() => speakText(promptShapeName, language)}
              >
                <FontAwesomeIcon icon={faVolumeHigh} />
              </Button>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                gap: 2,
                maxWidth: 680,
                mx: 'auto',
              }}
            >
              {COLOR_SHAPES.map((item) => (
                <Card key={item.id} sx={{ backgroundColor: '#F8F9FA' }}>
                  <CardActionArea
                    onClick={() => handleShapePick(item)}
                    sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                  >
                    <svg width="86" height="86" viewBox="0 0 100 100">
                      {item.shape === 'circle' && <circle cx="50" cy="50" r="40" fill={item.color} />}
                      {item.shape === 'square' && <rect x="14" y="14" width="72" height="72" rx="10" fill={item.color} />}
                      {item.shape === 'triangle' && <polygon points="50,10 90,88 10,88" fill={item.color} />}
                      {item.shape === 'star' && (
                        <polygon
                          points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36"
                          fill={item.color}
                        />
                      )}
                    </svg>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Box>
        )}
      </Paper>
    </Container>
  );
}
