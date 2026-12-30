import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Paper,
  IconButton,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faVolumeHigh,
  faLightbulb,
  faStar,
  faPuzzlePiece,
  faRotateLeft,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText } from '../utils/speechHelper';

const SPELLING_CATEGORIES = [
  { id: 'all', emoji: '🌟', label: { en: 'All (42)', te: 'అన్నీ (42)', hi: 'सभी (42)' } },
  { id: 'Animals', emoji: '🦁', label: { en: 'Animals', te: 'జంతువులు', hi: 'जानवर' } },
  { id: 'Birds', emoji: '🦜', label: { en: 'Birds', te: 'పక్షులు', hi: 'पक्षी' } },
  { id: 'Fruits', emoji: '🍎', label: { en: 'Fruits', te: 'పండ్లు', hi: 'फल' } },
  { id: 'Trees & Plants', emoji: '🌳', label: { en: 'Trees & Plants', te: 'చెట్లు & మొక్కలు', hi: 'पेड़ और पौधे' } },
  { id: 'Things & Vehicles', emoji: '🚗', label: { en: 'Things & Vehicles', te: 'వస్తువులు & వాహనాలు', hi: 'चीज़ें और वाहन' } },
];

const SPELLING_ITEMS = [
  // Animals (9)
  { word: 'LION', category: 'Animals', emoji: '🦁', te: 'సింహం', hi: 'शेर', clueEn: 'King of the jungle!', clueTe: 'అడవికి రాజు!', clueHi: 'जंगल का राजा!' },
  { word: 'TIGER', category: 'Animals', emoji: '🐯', te: 'పులి', hi: 'बाघ', clueEn: 'Orange cat with black stripes.', clueTe: 'నల్లని చారలు ఉన్న పెద్ద పిల్లి.', clueHi: 'काली धारियों वाला बड़ा जानवर।' },
  { word: 'ZEBRA', category: 'Animals', emoji: '🦓', te: 'జీబ్రా', hi: 'ज़ेबरा', clueEn: 'Black and white striped horse.', clueTe: 'నలుపు తెలుపు చారల గుర్రం.', clueHi: 'काली और सफेद धारियों वाला घोड़ा।' },
  { word: 'MONKEY', category: 'Animals', emoji: '🐒', te: 'కోతి', hi: 'बंदर', clueEn: 'Loves bananas and swinging on trees.', clueTe: 'అరటిపండ్లు ఇష్టపడే చెట్ల జంతువు.', clueHi: 'पेड़ों पर कूदने वाला और केले खाने वाला।' },
  { word: 'ELEPHANT', category: 'Animals', emoji: '🐘', te: 'ఏనుగు', hi: 'हाथी', clueEn: 'Big animal with a long trunk.', clueTe: 'పొడవైన తొండం ఉన్న పెద్ద జంతువు.', clueHi: 'लंबी सूंड वाला सबसे बड़ा जानवर।' },
  { word: 'RABBIT', category: 'Animals', emoji: '🐰', te: 'కుందేలు', hi: 'खरगोश', clueEn: 'Fluffy ears and loves carrots.', clueTe: 'పొడవైన చెవులు, క్యారెట్ ఇష్టం.', clueHi: 'लंबे कान और गाजर खाने वाला।' },
  { word: 'GIRAFFE', category: 'Animals', emoji: '🦒', te: 'జిరాఫీ', hi: 'जिराफ़', clueEn: 'Tallest animal with a long neck.', clueTe: 'పొడవైన మెడ ఉన్న జంతువు.', clueHi: 'सबसे लंबी गर्दन वाला जानवर।' },
  { word: 'DOG', category: 'Animals', emoji: '🐶', te: 'కుక్క', hi: 'कुत्ता', clueEn: 'Friendly pet that says woof!', clueTe: 'భౌ భౌ అని మొరిగే నేస్తం.', clueHi: 'वफादार दोस्त जो भौं-भौं करता है।' },
  { word: 'CAT', category: 'Animals', emoji: '🐱', te: 'పిల్లి', hi: 'बिल्ली', clueEn: 'Cute pet that says meow!', clueTe: 'మ్యావ్ మ్యావ్ అని అంటుంది.', clueHi: 'प्यारी सी जो म्याऊँ करती है।' },

  // Birds (8)
  { word: 'PARROT', category: 'Birds', emoji: '🦜', te: 'చిలుక', hi: 'तोता', clueEn: 'Green bird that can talk!', clueTe: 'మాట్లాడగల ఆకుపచ్చ పక్షి!', clueHi: 'हरा पक्षी जो बोल सकता है!' },
  { word: 'PEACOCK', category: 'Birds', emoji: '🦚', te: 'నెమలి', hi: 'मोर', clueEn: 'Dances in the rain with colorful feathers.', clueTe: 'వర్షంలో నాట్యం చేసే అందమైన పక్షి.', clueHi: 'बारिश में नाचने वाला सुंदर पक्षी।' },
  { word: 'OWL', category: 'Birds', emoji: '🦉', te: 'గుడ్లగూబ', hi: 'उल्लू', clueEn: 'Big eyes, stays awake at night.', clueTe: 'రాత్రిపూట మేల్కొని ఉండే పక్షి.', clueHi: 'बड़ी आँखों वाला जो रात में जागता है।' },
  { word: 'DUCK', category: 'Birds', emoji: '🦆', te: 'బాతు', hi: 'बत्तख', clueEn: 'Swims in water and says quack!', clueTe: 'నీటిలో ఈదుతూ క్వాక్ అంటుంది.', clueHi: 'पानी में तैरती और क्वैक करती है।' },
  { word: 'EAGLE', category: 'Birds', emoji: '🦅', te: 'గద్ద', hi: 'गरुड़', clueEn: 'Flies very high in the sky.', clueTe: 'ఆకాశంలో చాలా ఎత్తుగా ఎగురుతుంది.', clueHi: 'आसमान में बहुत ऊँचा उड़ता है।' },
  { word: 'SWAN', category: 'Birds', emoji: '🦢', te: 'హంస', hi: 'हंस', clueEn: 'Graceful white water bird.', clueTe: 'తెల్లని అందమైన నీటి పక్షి.', clueHi: 'सफेद सुंदर पानी का पक्षी।' },
  { word: 'PENGUIN', category: 'Birds', emoji: '🐧', te: 'పెంగ్విన్', hi: 'पेंगुइन', clueEn: 'Lives on ice and wears a tuxedo!', clueTe: 'మంచులో నివసించే పక్షి.', clueHi: 'बर्फ पर रहने वाला प्यारा पक्षी।' },
  { word: 'CROW', category: 'Birds', emoji: '🐦‍⬛', te: 'కాకి', hi: 'कौआ', clueEn: 'Black bird that says caw caw.', clueTe: 'కావ్ కావ్ అని అరిచే నల్ల పక్షి.', clueHi: 'काला पक्षी जो काँव-काँव करता है।' },

  // Fruits (9)
  { word: 'APPLE', category: 'Fruits', emoji: '🍎', te: 'ఆపిల్', hi: 'सेब', clueEn: 'Crunchy red fruit.', clueTe: 'ఎర్రని తియ్యటి పండు.', clueHi: 'लाल और मीठा फल।' },
  { word: 'MANGO', category: 'Fruits', emoji: '🥭', te: 'మామిడి', hi: 'आम', clueEn: 'Sweet yellow king of fruits.', clueTe: 'పండ్లలో రారాజు.', clueHi: 'फलों का राजा पीला आम।' },
  { word: 'BANANA', category: 'Fruits', emoji: '🍌', te: 'అరటిపండు', hi: 'केला', clueEn: 'Long yellow fruit monkeys love.', clueTe: 'పసుపు రంగు తియ్యని పండు.', clueHi: 'पीला फल जो बंदरों को पसंद है।' },
  { word: 'GRAPES', category: 'Fruits', emoji: '🍇', te: 'ద్రాక్ష', hi: 'अंगूर', clueEn: 'Small juicy fruits in a bunch.', clueTe: 'గుత్తులుగా ఉండే తియ్యని పండ్లు.', clueHi: 'गुच्छे में उगने वाले रसीले फल।' },
  { word: 'ORANGE', category: 'Fruits', emoji: '🍊', te: 'నారింజ', hi: 'संतरा', clueEn: 'Round citrus fruit full of Vitamin C.', clueTe: 'గుండ్రని నారింజ రంగు పండు.', clueHi: 'गोल और रसीला संतरा।' },
  { word: 'PAPAYA', category: 'Fruits', emoji: '🍈', te: 'బొప్పాయి', hi: 'पपीता', clueEn: 'Soft orange fruit with black seeds.', clueTe: 'నల్లని గింజలు ఉండే తియ్యని పండు.', clueHi: 'काले बीजों वाला मीठा फल।' },
  { word: 'CHERRY', category: 'Fruits', emoji: '🍒', te: 'చెర్రీ', hi: 'चेरी', clueEn: 'Tiny bright red fruit on cakes.', clueTe: 'కేక్ మీద ఉండే చిన్న ఎర్ర పండు.', clueHi: 'केक के ऊपर लगने वाला छोटा लाल फल।' },
  { word: 'MELON', category: 'Fruits', emoji: '🍉', te: 'పుచ్చకాయ', hi: 'तरबूज', clueEn: 'Big juicy summer fruit.', clueTe: 'వేసవిలో తినే రసభరిత పండు.', clueHi: 'गर्मियों का बड़ा रसीला फल।' },
  { word: 'PEAR', category: 'Fruits', emoji: '🍐', te: 'బేరిపండు', hi: 'नाशपाती', clueEn: 'Sweet green bell-shaped fruit.', clueTe: 'ఆకుపచ్చని తియ్యటి పండు.', clueHi: 'हरा और मीठा फल।' },

  // Trees & Plants (8)
  { word: 'TREE', category: 'Trees & Plants', emoji: '🌳', te: 'చెట్టు', hi: 'पेड़', clueEn: 'Gives us shade, fruits, and oxygen.', clueTe: 'మనకు నీడ, పండ్లు ఇస్తుంది.', clueHi: 'हमें छाया, फल और हवा देता है।' },
  { word: 'FLOWER', category: 'Trees & Plants', emoji: '🌸', te: 'పువ్వు', hi: 'फूल', clueEn: 'Colorful and smells sweet.', clueTe: 'రంగురంగుల సువాసనగలది.', clueHi: 'रंग-बिरंगा और खुशबूदार।' },
  { word: 'LEAF', category: 'Trees & Plants', emoji: '🍃', te: 'ఆకు', hi: 'पत्ता', clueEn: 'Green part on a tree branch.', clueTe: 'చెట్టు కొమ్మలపై ఉండే ఆకుపచ్చ భాగం.', clueHi: 'पेड़ की डाल पर हरा भाग।' },
  { word: 'LOTUS', category: 'Trees & Plants', emoji: '🪷', te: 'తామర', hi: 'कमल', clueEn: 'National flower that floats on water.', clueTe: 'నీటిపై తేలే మన జాతీయ పుష్పం.', clueHi: 'पानी में खिलने वाला राष्ट्रीय फूल।' },
  { word: 'ROSE', category: 'Trees & Plants', emoji: '🌹', te: 'గులాబీ', hi: 'गुलाब', clueEn: 'Pretty red flower with soft petals.', clueTe: 'అందమైన ఎర్రని పువ్వు.', clueHi: 'सुंदर लाल फूल।' },
  { word: 'CACTUS', category: 'Trees & Plants', emoji: '🌵', te: 'నాగజెముడు', hi: 'कैक्टस', clueEn: 'Spiky green plant in the desert.', clueTe: 'ఎడారిలో పెరిగే ముళ్ల మొక్క.', clueHi: 'रेगिस्तान में उगने वाला काँटेदार पौधा।' },
  { word: 'BAMBOO', category: 'Trees & Plants', emoji: '🎋', te: 'వెదురు', hi: 'बाँस', clueEn: 'Tall hollow green plant pandas eat.', clueTe: 'పాండాలు తినే పొడవైన మొక్క.', clueHi: 'लंबा हरा पौधा जिसे पांडा खाते हैं।' },
  { word: 'SEED', category: 'Trees & Plants', emoji: '🌱', te: 'విత్తనం', hi: 'बीज', clueEn: 'Grows into a big plant!', clueTe: 'చిన్నగా ఉండి పెద్ద మొక్కగా పెరుగుతుంది.', clueHi: 'मिट्टी में बोने से पौधा बनता है।' },

  // Things & Vehicles (8)
  { word: 'CAR', category: 'Things & Vehicles', emoji: '🚗', te: 'కారు', hi: 'कार', clueEn: 'Four-wheel vehicle on the road.', clueTe: 'నాలుగు చక్రాల వాహనం.', clueHi: 'सड़क पर चलने वाली चार पहियों की गाड़ी।' },
  { word: 'BUS', category: 'Things & Vehicles', emoji: '🚌', te: 'బస్సు', hi: 'बस', clueEn: 'Big yellow vehicle that takes kids to school.', clueTe: 'పిల్లలను స్కూల్‌కు తీసుకెళ్లే వాహనం.', clueHi: 'बच्चों को स्कूल ले जाने वाली बड़ी गाड़ी।' },
  { word: 'TRAIN', category: 'Things & Vehicles', emoji: '🚂', te: 'రైలు', hi: 'रेलगाड़ी', clueEn: 'Choo-choo! Runs on tracks.', clueTe: 'పట్టాలపై వెళ్లే చుక్ చుక్ బండి.', clueHi: 'पटरियों पर चलने वाली छुक-छुक गाड़ी।' },
  { word: 'BOAT', category: 'Things & Vehicles', emoji: '⛵', te: 'పడవ', hi: 'नाव', clueEn: 'Sails smoothly on the river.', clueTe: 'నీటిపై ప్రయాణించేది.', clueHi: 'पानी में तैरने वाली।' },
  { word: 'ROCKET', category: 'Things & Vehicles', emoji: '🚀', te: 'రాకెట్', hi: 'रॉकेट', clueEn: 'Zooms up into outer space!', clueTe: 'అంతరిక్షంలోకి ఎగిరే వాహనం.', clueHi: 'अंतरिक्ष में उड़ने वाला यान।' },
  { word: 'BICYCLE', category: 'Things & Vehicles', emoji: '🚲', te: 'సైకిల్', hi: 'साइकिल', clueEn: 'Two wheels you pedal with your feet.', clueTe: 'రెండు చక్రాలతో తొక్కుతూ వెళ్లేది.', clueHi: 'दो पहियों वाली जिसे पैडल से चलाते हैं।' },
  { word: 'CLOCK', category: 'Things & Vehicles', emoji: '⏰', te: 'గడియారం', hi: 'घड़ी', clueEn: 'Tells us the time tick-tock.', clueTe: 'సమయం చెప్పేది.', clueHi: 'टिक-टिक करके समय बताती है।' },
  { word: 'BOOK', category: 'Things & Vehicles', emoji: '📖', te: 'పుస్తకం', hi: 'किताब', clueEn: 'Full of stories and pictures to read.', clueTe: 'కథలు, బొమ్మలు ఉండేది.', clueHi: 'कहानियों और चित्रों से भरी।' },
];

function splitGraphemes(word, lang) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(lang, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(word), (s) => s.segment);
  }
  return Array.from(word);
}

function scrambleSegments(segments) {
  const arr = segments.map((char, idx) => ({ id: `${char}-${idx}-${Math.random()}`, char }));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.map((x) => x.char).join('') === segments.join('') && segments.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export default function PictureSpellingGame({ language, onEarnStar }) {
  const t = translations[language] || translations.en;
  const [selectedCat, setSelectedCat] = useState('all');
  const [itemIndex, setItemIndex] = useState(0);
  const [placed, setPlaced] = useState([]);
  const [tiles, setTiles] = useState([]);
  const [solved, setSolved] = useState(false);
  const [clueText, setClueText] = useState('');
  const [score, setScore] = useState(0);

  const filteredItems =
    selectedCat === 'all'
      ? SPELLING_ITEMS
      : SPELLING_ITEMS.filter((item) => item.category === selectedCat);

  const currentItem = filteredItems[itemIndex % filteredItems.length] || SPELLING_ITEMS[0];

  const targetWord =
    language === 'te' ? currentItem.te : language === 'hi' ? currentItem.hi : currentItem.word;

  const targetSegments = splitGraphemes(targetWord, language);

  const initRound = useCallback(() => {
    const segs = splitGraphemes(targetWord, language);
    setPlaced(Array(segs.length).fill(null));
    setTiles(scrambleSegments(segs));
    setSolved(false);
    setClueText('');
  }, [targetWord, language]);

  useEffect(() => {
    initRound();
  }, [initRound]);

  const handleTileClick = useCallback(
    (tile) => {
      if (solved) return;
      const emptyIdx = placed.findIndex((p) => p === null);
      if (emptyIdx === -1) return;

      speakText(tile.char, language);

      const nextPlaced = [...placed];
      nextPlaced[emptyIdx] = tile;
      setPlaced(nextPlaced);
      setTiles((prev) => prev.filter((x) => x.id !== tile.id));

      if (nextPlaced.every((p) => p !== null)) {
        const attempt = nextPlaced.map((p) => p.char).join('');
        if (attempt === targetWord) {
          setSolved(true);
          setScore((s) => s + 1);
          if (onEarnStar) onEarnStar(2);
          const winSpeech =
            language === 'te'
              ? `శభాష్! ${targetWord}`
              : language === 'hi'
              ? `शाबाश! ${targetWord}`
              : `Awesome! ${targetWord}`;
          speakText(winSpeech, language);
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.6 },
          });
        }
      }
    },
    [solved, placed, targetWord, language, onEarnStar]
  );

  const handleSlotClick = (slotIdx) => {
    if (solved) return;
    const tile = placed[slotIdx];
    if (!tile) return;
    const nextPlaced = [...placed];
    nextPlaced[slotIdx] = null;
    setPlaced(nextPlaced);
    setTiles((prev) => [...prev, tile]);
  };

  const handleNext = useCallback(() => {
    setItemIndex((prev) => (prev + 1) % filteredItems.length);
  }, [filteredItems.length]);

  const handleClue = () => {
    const clue =
      language === 'te'
        ? currentItem.clueTe
        : language === 'hi'
        ? currentItem.clueHi
        : currentItem.clueEn;
    setClueText(clue);
    speakText(clue, language);

    const emptyIdx = placed.findIndex((p) => p === null);
    if (emptyIdx !== -1) {
      const neededChar = targetSegments[emptyIdx];
      const matchTile = tiles.find((tile) => tile.char === neededChar);
      if (matchTile) {
        handleTileClick(matchTile);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toUpperCase();
      if (language === 'en' && /^[A-Z]$/.test(key) && !solved) {
        const matchTile = tiles.find((tile) => tile.char === key);
        if (matchTile) handleTileClick(matchTile);
      } else if (e.key === 'Backspace' && !solved) {
        const lastFilledIdx = [...placed].reverse().findIndex((p) => p !== null);
        if (lastFilledIdx !== -1) {
          const actualIdx = placed.length - 1 - lastFilledIdx;
          const tile = placed[actualIdx];
          const nextPlaced = [...placed];
          nextPlaced[actualIdx] = null;
          setPlaced(nextPlaced);
          setTiles((prev) => [...prev, tile]);
        }
      } else if (e.key === 'Enter' && solved) {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [language, tiles, placed, solved, handleTileClick, handleNext]);

  const activeCategoryObj = SPELLING_CATEGORIES.find((c) => c.id === currentItem.category);
  const localizedCategoryName = activeCategoryObj
    ? activeCategoryObj.label[language] || activeCategoryObj.label.en
    : currentItem.category;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 4 },
          borderRadius: '28px',
          backgroundColor: '#FFFFFF',
          border: '3px solid #FFF3CD',
          boxShadow: '0 10px 30px rgba(45, 49, 66, 0.06)',
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ color: '#2D3142', display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <FontAwesomeIcon icon={faPuzzlePiece} style={{ color: '#FFB703' }} />
              <span>{t.spellingTitle}</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {t.spellingSubtitle}
            </Typography>
          </Box>
          <Chip
            icon={<FontAwesomeIcon icon={faStar} style={{ color: '#FFB703', marginLeft: 10 }} />}
            label={`${score} / ${filteredItems.length}`}
            sx={{ backgroundColor: '#FFF8E1', color: '#9A6700', fontSize: '1rem', py: 2.2, px: 1 }}
          />
        </Box>

        {/* Category Filter */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
          {SPELLING_CATEGORIES.map((cat) => (
            <Chip
              key={cat.id}
              label={`${cat.emoji} ${cat.label[language] || cat.label.en}`}
              clickable
              onClick={() => {
                setSelectedCat(cat.id);
                setItemIndex(0);
              }}
              sx={{
                backgroundColor: selectedCat === cat.id ? '#FFB703' : '#F8F9FA',
                color: selectedCat === cat.id ? '#FFFFFF' : '#2D3142',
                fontWeight: 700,
              }}
            />
          ))}
        </Box>

        {/* Side-by-side Spelling Arena */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 3,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Picture + Category + Speaker (Strictly Active Language Only) */}
          <Box
            sx={{
              flex: '1 1 42%',
              background: 'linear-gradient(135deg, #FFF5F8 0%, #FFFBEB 100%)',
              borderRadius: '24px',
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #FFE5EC',
            }}
          >
            <Chip
              label={localizedCategoryName}
              size="small"
              sx={{ mb: 1.5, backgroundColor: '#FFFFFF', fontWeight: 700, color: '#FF477E' }}
            />
            <Typography sx={{ fontSize: '5.5rem', lineHeight: 1.1, my: 1 }}>
              {currentItem.emoji}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1 }}>
              <IconButton
                onClick={() => speakText(targetWord, language)}
                sx={{
                  backgroundColor: '#FF6B9D',
                  color: '#FFFFFF',
                  '&:hover': { backgroundColor: '#E0487B' },
                }}
                aria-label={t.hearWord}
              >
                <FontAwesomeIcon icon={faVolumeHigh} />
              </IconButton>
              <Button variant="text" onClick={() => speakText(targetWord, language)} sx={{ fontWeight: 700 }}>
                {t.hearWord}
              </Button>
            </Box>
          </Box>

          {/* Right: Drop Slots + Jumbled Letter Tiles */}
          <Box
            sx={{
              flex: '1 1 58%',
              backgroundColor: '#F9FAFC',
              borderRadius: '24px',
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '2px solid #EEF0F4',
            }}
          >
            <Box>
              {/* Drop Slots */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.2, mb: 3 }}>
                {placed.map((slot, idx) => (
                  <Box
                    key={idx}
                    onClick={() => handleSlotClick(idx)}
                    sx={{
                      minWidth: { xs: 48, sm: 58 },
                      px: 1,
                      height: { xs: 52, sm: 62 },
                      borderRadius: '14px',
                      border: slot
                        ? solved
                          ? '3px solid #06D6A0'
                          : '3px solid #6C63FF'
                        : '3px dashed #CBD5E1',
                      backgroundColor: slot ? (solved ? '#E8F5E9' : '#FFFFFF') : '#F1F5F9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      fontFamily: "'Fredoka', 'Nunito', sans-serif",
                      color: '#2D3142',
                      cursor: slot && !solved ? 'pointer' : 'default',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {slot ? slot.char : ''}
                  </Box>
                ))}
              </Box>

              {solved && (
                <Typography
                  variant="h6"
                  sx={{ textAlign: 'center', color: '#05B384', fontWeight: 700, mb: 2 }}
                >
                  {t.greatJob}
                </Typography>
              )}
              {clueText && !solved && (
                <Typography
                  variant="body2"
                  sx={{
                    textAlign: 'center',
                    color: '#9A6700',
                    backgroundColor: '#FFF8E1',
                    p: 1,
                    borderRadius: '12px',
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  💡 {clueText}
                </Typography>
              )}

              {/* Scrambled Letter Tiles */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.2, minHeight: 64 }}>
                {tiles.map((tile) => (
                  <Button
                    key={tile.id}
                    variant="contained"
                    onClick={() => handleTileClick(tile)}
                    sx={{
                      minWidth: 54,
                      height: 54,
                      borderRadius: '16px',
                      backgroundColor: '#FFB703',
                      color: '#2D3142',
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      '&:hover': { backgroundColor: '#FFA000' },
                    }}
                  >
                    {tile.char}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* Controls */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5, mt: 3 }}>
              <Button
                variant="outlined"
                startIcon={<FontAwesomeIcon icon={faLightbulb} />}
                onClick={handleClue}
                disabled={solved}
                sx={{ borderColor: '#FFB703', color: '#B27B00', borderWidth: 2 }}
              >
                {t.clueButton}
              </Button>
              <Button
                variant="outlined"
                startIcon={<FontAwesomeIcon icon={faRotateLeft} />}
                onClick={initRound}
                sx={{ borderColor: '#6C63FF', color: '#6C63FF', borderWidth: 2 }}
              >
                {t.clearSlots}
              </Button>
              <Button
                variant="contained"
                endIcon={<FontAwesomeIcon icon={faArrowRight} />}
                onClick={handleNext}
                sx={{
                  backgroundColor: solved ? '#06D6A0' : '#4ECDC4',
                  color: '#FFFFFF',
                }}
              >
                {t.nextWord}
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
