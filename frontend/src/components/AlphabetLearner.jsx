import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Card,
  CardActionArea,
  Chip,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFont } from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText } from '../utils/speechHelper';

const ENGLISH_LETTERS = [
  { char: 'A', word: 'Apple', emoji: '🍎', speech: 'A for Apple' },
  { char: 'B', word: 'Ball', emoji: '⚽', speech: 'B for Ball' },
  { char: 'C', word: 'Cat', emoji: '🐱', speech: 'C for Cat' },
  { char: 'D', word: 'Dog', emoji: '🐶', speech: 'D for Dog' },
  { char: 'E', word: 'Elephant', emoji: '🐘', speech: 'E for Elephant' },
  { char: 'F', word: 'Fish', emoji: '🐟', speech: 'F for Fish' },
  { char: 'G', word: 'Grapes', emoji: '🍇', speech: 'G for Grapes' },
  { char: 'H', word: 'Hat', emoji: '🎩', speech: 'H for Hat' },
  { char: 'I', word: 'Ice Cream', emoji: '🍦', speech: 'I for Ice Cream' },
  { char: 'J', word: 'Juice', emoji: '🧃', speech: 'J for Juice' },
  { char: 'K', word: 'Kite', emoji: '🪁', speech: 'K for Kite' },
  { char: 'L', word: 'Lion', emoji: '🦁', speech: 'L for Lion' },
  { char: 'M', word: 'Mango', emoji: '🥭', speech: 'M for Mango' },
  { char: 'N', word: 'Nest', emoji: '🪹', speech: 'N for Nest' },
  { char: 'O', word: 'Orange', emoji: '🍊', speech: 'O for Orange' },
  { char: 'P', word: 'Parrot', emoji: '🦜', speech: 'P for Parrot' },
  { char: 'Q', word: 'Queen', emoji: '👑', speech: 'Q for Queen' },
  { char: 'R', word: 'Rabbit', emoji: '🐰', speech: 'R for Rabbit' },
  { char: 'S', word: 'Sun', emoji: '☀️', speech: 'S for Sun' },
  { char: 'T', word: 'Tiger', emoji: '🐯', speech: 'T for Tiger' },
  { char: 'U', word: 'Umbrella', emoji: '☂️', speech: 'U for Umbrella' },
  { char: 'V', word: 'Van', emoji: '🚐', speech: 'V for Van' },
  { char: 'W', word: 'Watch', emoji: '⌚', speech: 'W for Watch' },
  { char: 'X', word: 'Xylophone', emoji: '🎶', speech: 'X for Xylophone' },
  { char: 'Y', word: 'Yak', emoji: '🐃', speech: 'Y for Yak' },
  { char: 'Z', word: 'Zebra', emoji: '🦓', speech: 'Z for Zebra' },
];

const TELUGU_LETTERS = [
  { char: 'అ', word: 'అమ్మ', emoji: '👩', speech: 'అ అమ్మ' },
  { char: 'ఆ', word: 'ఆవు', emoji: '🐄', speech: 'ఆ ఆవు' },
  { char: 'ఇ', word: 'ఇల్లు', emoji: '🏠', speech: 'ఇ ఇల్లు' },
  { char: 'ఈ', word: 'ఈగ', emoji: '🪰', speech: 'ఈ ఈగ' },
  { char: 'ఉ', word: 'ఉడుత', emoji: '🐿️', speech: 'ఉ ఉడుత' },
  { char: 'ఊ', word: 'ఊయల', emoji: '🎠', speech: 'ఊ ఊయల' },
  { char: 'ఋ', word: 'ఋషి', emoji: '🧘', speech: 'ఋ ఋషి' },
  { char: 'ఎ', word: 'ఎలుక', emoji: '🐭', speech: 'ఎ ఎలుక' },
  { char: 'ఏ', word: 'ఏనుగు', emoji: '🐘', speech: 'ఏ ఏనుగు' },
  { char: 'ఐ', word: 'ఐదు', emoji: '5️⃣', speech: 'ఐ ఐదు' },
  { char: 'ఒ', word: 'ఒంటె', emoji: '🐪', speech: 'ఒ ఒంటె' },
  { char: 'ఓ', word: 'ఓడ', emoji: '🚢', speech: 'ఓ ఓడ' },
  { char: 'ఔ', word: 'ఔషధం', emoji: '💊', speech: 'ఔ ఔషధం' },
  { char: 'అం', word: 'అంగడి', emoji: '🏪', speech: 'అం అంగడి' },
  { char: 'క', word: 'కమలం', emoji: '🪷', speech: 'క కమలం' },
  { char: 'ఖ', word: 'ఖడ్గం', emoji: '⚔️', speech: 'ఖ ఖడ్గం' },
  { char: 'గ', word: 'గంట', emoji: '🔔', speech: 'గ గంట' },
  { char: 'చ', word: 'చందమామ', emoji: '🌙', speech: 'చ చందమామ' },
  { char: 'జ', word: 'జెండా', emoji: '🚩', speech: 'జ జెండా' },
  { char: 'ట', word: 'టమాటా', emoji: '🍅', speech: 'ట టమాటా' },
  { char: 'త', word: 'తాబేలు', emoji: '🐢', speech: 'త తాబేలు' },
  { char: 'న', word: 'నెమలి', emoji: '🦚', speech: 'న నెమలి' },
  { char: 'ప', word: 'పలక', emoji: '📝', speech: 'ప పలక' },
  { char: 'బ', word: 'బంతి', emoji: '⚽', speech: 'బ బంతి' },
  { char: 'మ', word: 'మంచం', emoji: '🛏️', speech: 'మ మంచం' },
  { char: 'ర', word: 'రవి', emoji: '☀️', speech: 'ర రవి' },
  { char: 'ల', word: 'లడ్డు', emoji: '🟡', speech: 'ల లడ్డు' },
  { char: 'వ', word: 'వనము', emoji: '🌳', speech: 'వ వనము' },
  { char: 'స', word: 'సూర్యుడు', emoji: '🌞', speech: 'స సూర్యుడు' },
  { char: 'హ', word: 'హంస', emoji: '🦢', speech: 'హ హంస' },
];

// Complete 49-letter Hindi Varnamala: 13 Swar + 33 Vyanjan + 3 Samyukt Akshar
const HINDI_SWAR = [
  { char: 'अ', word: 'अनार', emoji: '🍎', speech: 'अ से अनार' },
  { char: 'आ', word: 'आम', emoji: '🥭', speech: 'आ से आम' },
  { char: 'इ', word: 'इमली', emoji: '🫛', speech: 'इ से इमली' },
  { char: 'ई', word: 'ईख', emoji: '🎋', speech: 'ई से ईख' },
  { char: 'उ', word: 'उल्लू', emoji: '🦉', speech: 'उ से उल्लू' },
  { char: 'ऊ', word: 'ऊन', emoji: '🧶', speech: 'ऊ से ऊन' },
  { char: 'ऋ', word: 'ऋषि', emoji: '🧘', speech: 'ऋ से ऋषि' },
  { char: 'ए', word: 'एड़ी', emoji: '🦶', speech: 'ए से एड़ी' },
  { char: 'ऐ', word: 'ऐनक', emoji: '👓', speech: 'ऐ से ऐनक' },
  { char: 'ओ', word: 'ओखली', emoji: '🥣', speech: 'ओ से ओखली' },
  { char: 'औ', word: 'औरत', emoji: '👩', speech: 'औ से औरत' },
  { char: 'अं', word: 'अंगूर', emoji: '🍇', speech: 'अं से अंगूर' },
  { char: 'अः', word: 'प्रातः', emoji: '🌅', speech: 'अः खाली' },
];

const HINDI_VYANJAN = [
  { char: 'क', word: 'कबूतर', emoji: '🕊️', speech: 'क से कबूतर' },
  { char: 'ख', word: 'खरगोश', emoji: '🐰', speech: 'ख से खरगोश' },
  { char: 'ग', word: 'गमला', emoji: '🪴', speech: 'ग से गमला' },
  { char: 'घ', word: 'घर', emoji: '🏠', speech: 'घ से घर' },
  { char: 'ङ', word: 'ङ खाली', emoji: '✨', speech: 'ङ खाली' },

  { char: 'च', word: 'चम्मच', emoji: '🥄', speech: 'च से चम्मच' },
  { char: 'छ', word: 'छतरी', emoji: '☂️', speech: 'छ से छतरी' },
  { char: 'ज', word: 'जहाज', emoji: '🚢', speech: 'ज से जहाज' },
  { char: 'झ', word: 'झंडा', emoji: '🚩', speech: 'झ से झंडा' },
  { char: 'ञ', word: 'ञ खाली', emoji: '✨', speech: 'ञ खाली' },

  { char: 'ट', word: 'टमाटर', emoji: '🍅', speech: 'ट से टमाटर' },
  { char: 'ठ', word: 'ठठेरा', emoji: '🔨', speech: 'ठ से ठठेरा' },
  { char: 'ड', word: 'डमरू', emoji: '🥁', speech: 'ड से डमरू' },
  { char: 'ढ', word: 'ढक्कन', emoji: '🍲', speech: 'ढ से ढक्कन' },
  { char: 'ण', word: 'बाण', emoji: '🏹', speech: 'ण से बाण' },

  { char: 'त', word: 'तरबूज', emoji: '🍉', speech: 'त से तरबूज' },
  { char: 'थ', word: 'थर्मस', emoji: '🍼', speech: 'थ से थर्मस' },
  { char: 'द', word: 'दवात', emoji: '🖋️', speech: 'द से दवात' },
  { char: 'ध', word: 'धनुष', emoji: '🏹', speech: 'ध से धनुष' },
  { char: 'न', word: 'नल', emoji: '🚰', speech: 'न से नल' },

  { char: 'प', word: 'पतंग', emoji: '🪁', speech: 'प से पतंग' },
  { char: 'फ', word: 'फल', emoji: '🍓', speech: 'फ से फल' },
  { char: 'ब', word: 'बत्तख', emoji: '🦆', speech: 'ब से बत्तख' },
  { char: 'भ', word: 'भालू', emoji: '🐻', speech: 'भ से भालू' },
  { char: 'म', word: 'मछली', emoji: '🐟', speech: 'म से मछली' },

  { char: 'य', word: 'यज्ञ', emoji: '🔥', speech: 'य से यज्ञ' },
  { char: 'र', word: 'रथ', emoji: '🛞', speech: 'र से रथ' },
  { char: 'ल', word: 'लट्टू', emoji: '🪀', speech: 'ल से लट्टू' },
  { char: 'व', word: 'वन', emoji: '🌳', speech: 'व से वन' },

  { char: 'श', word: 'शलगम', emoji: '🥕', speech: 'श से शलगम' },
  { char: 'ष', word: 'षट्कोण', emoji: '🛑', speech: 'ष से षट्कोण' },
  { char: 'स', word: 'सपेरा', emoji: '🐍', speech: 'स से सपेरा' },
  { char: 'ह', word: 'हाथी', emoji: '🐘', speech: 'ह से हाथी' },
];

const HINDI_SAMYUKT = [
  { char: 'क्ष', word: 'क्षत्रिय', emoji: '🛡️', speech: 'क्ष से क्षत्रिय' },
  { char: 'त्र', word: 'त्रिशूल', emoji: '🔱', speech: 'त्र से त्रिशूल' },
  { char: 'ज्ञ', word: 'ज्ञानी', emoji: '📚', speech: 'ज्ञ से ज्ञानी' },
];

const CARD_COLORS = ['#FFE5EC', '#FFF3CD', '#E0F7FA', '#E8F5E9', '#EDE7F6', '#FFF0E0'];

export default function AlphabetLearner({ language, onEarnStar }) {
  const t = translations[language] || translations.en;
  const [activeChar, setActiveChar] = useState(null);

  const handleLetterClick = (item, ttsLang) => {
    setActiveChar(item.char);
    speakText(item.speech, ttsLang);
    if (onEarnStar) onEarnStar(1);
    confetti({
      particleCount: 24,
      spread: 50,
      origin: { y: 0.65 },
    });
  };

  const renderGrid = (items, ttsLang) => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(3, 1fr)',
          sm: 'repeat(5, 1fr)',
          md: 'repeat(7, 1fr)',
        },
        gap: 1.5,
      }}
    >
      {items.map((item, idx) => {
        const bg = CARD_COLORS[idx % CARD_COLORS.length];
        const isSelected = activeChar === item.char;
        return (
          <Card
            key={`${item.char}-${idx}`}
            sx={{
              backgroundColor: bg,
              border: isSelected ? '3px solid #FF477E' : '2px solid #FFFFFF',
              transform: isSelected ? 'scale(1.06)' : 'scale(1)',
              transition: 'all 0.18s ease',
            }}
          >
            <CardActionArea
              onClick={() => handleLetterClick(item, ttsLang)}
              sx={{ p: 1.5, textAlign: 'center' }}
            >
              <Typography sx={{ fontSize: '1.8rem', lineHeight: 1.1 }}>{item.emojiChar || item.emoji}</Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: '#2D3142', my: 0.5, fontSize: { xs: '1.8rem', md: '2.1rem' } }}
              >
                {item.char}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#5C6478', display: 'block' }}>
                {item.word}
              </Typography>
            </CardActionArea>
          </Card>
        );
      })}
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          p: { xs: 2.5, md: 4 },
          boxShadow: '0 10px 30px rgba(45, 49, 66, 0.06)',
          border: '3px solid #FFF0F5',
        }}
      >
        <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5, display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <FontAwesomeIcon icon={faFont} style={{ color: '#FF6B9D' }} />
          <span>{t.alphabetTitle}</span>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 2.5 }}>
          {t.alphabetSubtitle}
        </Typography>

        {language === 'en' && renderGrid(ENGLISH_LETTERS, 'en')}

        {language === 'te' && renderGrid(TELUGU_LETTERS, 'te')}

        {language === 'hi' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Chip label={t.hindiSwar} sx={{ mb: 1.5, backgroundColor: '#FFE5EC', color: '#D6336C' }} />
              {renderGrid(HINDI_SWAR, 'hi')}
            </Box>
            <Box>
              <Chip label={t.hindiVyanjan} sx={{ mb: 1.5, backgroundColor: '#E0F7FA', color: '#00796B' }} />
              {renderGrid(HINDI_VYANJAN, 'hi')}
            </Box>
            <Box>
              <Chip label={t.hindiSamyukt} sx={{ mb: 1.5, backgroundColor: '#EDE7F6', color: '#5E35B1' }} />
              {renderGrid(HINDI_SAMYUKT, 'hi')}
            </Box>
          </Box>
        )}
      </Box>
    </Container>
  );
}
