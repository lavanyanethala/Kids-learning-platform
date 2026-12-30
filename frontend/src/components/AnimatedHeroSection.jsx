import React, { useState } from 'react';
import { Box, Container, Typography, Button, Chip } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faWandMagicSparkles,
  faCommentDots,
  faPuzzlePiece,
  faPalette,
  faFont,
  faBookOpen,
} from '@fortawesome/free-solid-svg-icons';
import confetti from 'canvas-confetti';
import { translations } from '../utils/translations';
import { speakText } from '../utils/speechHelper';

export default function AnimatedHeroSection({ language, onQuickNavigate }) {
  const t = translations[language] || translations.en;
  const [speechBubble, setSpeechBubble] = useState(t.heroHint);

  const triggerSurprise = (key, colors) => {
    const msg = t.greetings[key] || t.heroHint;
    setSpeechBubble(msg);
    speakText(msg, language);
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.55 },
      colors: colors || ['#FF6B9D', '#4ECDC4', '#FFB703', '#6C63FF', '#06D6A0'],
    });
  };

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #FFF5F8 0%, #F0FAFF 52%, #FFFBEB 100%)',
        borderBottom: '3px solid #FFE5EC',
        py: { xs: 4, md: 6 },
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes waveArm {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-18deg); }
        }
        @keyframes bounceBall {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-22px) scale(1.04); }
        }
        @keyframes spinSun {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes driftCloud {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(14px); }
        }
        .hero-float { animation: floatSlow 3.5s ease-in-out infinite; }
        .hero-wave { transform-origin: 18px 80px; animation: waveArm 1.8s ease-in-out infinite; }
        .hero-wave-boy { transform-origin: 62px 80px; animation: waveArm 2s ease-in-out infinite reverse; }
        .hero-ball { animation: bounceBall 1.7s ease-in-out infinite; }
        .hero-sun { transform-origin: 45px 45px; animation: spinSun 18s linear infinite; }
        .hero-cloud { animation: driftCloud 5s ease-in-out infinite; }
      `}</style>

      <Container maxWidth="lg">
        {/* Clean 50/50 side-by-side flexbox layout */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 4, md: 5 },
          }}
        >
          {/* Left 50%: Content & Quick Actions */}
          <Box sx={{ flex: '1 1 50%', width: '100%' }}>
            <Chip
              icon={<FontAwesomeIcon icon={faWandMagicSparkles} style={{ color: '#9A6700', marginLeft: 10 }} />}
              label={t.heroBadge}
              sx={{
                mb: 2,
                backgroundColor: '#FFF3CD',
                color: '#9A6700',
                fontWeight: 700,
                fontSize: '0.88rem',
                border: '1.5px solid #FFE082',
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', sm: '2.6rem', md: '3rem' },
                lineHeight: 1.18,
                color: '#2D3142',
                mb: 2,
              }}
            >
              {t.heroTitle}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: '1.08rem',
                color: '#5C6478',
                lineHeight: 1.65,
                mb: 3,
                maxWidth: 540,
              }}
            >
              {t.heroSubtitle}
            </Typography>

            {/* Quick-action buttons */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button
                variant="contained"
                startIcon={<FontAwesomeIcon icon={faPuzzlePiece} />}
                onClick={() => onQuickNavigate('spelling')}
                sx={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #FF8E53 100%)',
                  color: '#FFF',
                }}
              >
                {t.quickJumbled}
              </Button>
              <Button
                variant="contained"
                startIcon={<FontAwesomeIcon icon={faPalette} />}
                onClick={() => onQuickNavigate('drawing')}
                sx={{
                  background: 'linear-gradient(135deg, #4ECDC4 0%, #2BB3A9 100%)',
                  color: '#FFF',
                }}
              >
                {t.quickDrawing}
              </Button>
              <Button
                variant="contained"
                startIcon={<FontAwesomeIcon icon={faFont} />}
                onClick={() => onQuickNavigate('alphabet')}
                sx={{
                  background: 'linear-gradient(135deg, #6C63FF 0%, #8E87FF 100%)',
                  color: '#FFF',
                }}
              >
                {t.quickPhonics}
              </Button>
              <Button
                variant="contained"
                startIcon={<FontAwesomeIcon icon={faBookOpen} />}
                onClick={() => onQuickNavigate('poem')}
                sx={{
                  background: 'linear-gradient(135deg, #FFB703 0%, #FB8500 100%)',
                  color: '#FFF',
                }}
              >
                {t.quickPoems}
              </Button>
            </Box>
          </Box>

          {/* Right 50%: Interactive SVG Animation Arena */}
          <Box sx={{ flex: '1 1 50%', width: '100%' }}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: '32px',
                background: 'linear-gradient(180deg, #D9F4FF 0%, #E8F9FF 62%, #C8F7C5 62%, #A8E6CF 100%)',
                border: '4px solid #FFFFFF',
                boxShadow: '0 16px 36px rgba(78, 205, 196, 0.22)',
                p: 2.5,
                minHeight: 350,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Speech Bubble */}
              <Box
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  borderRadius: '18px',
                  px: 2,
                  py: 1,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                  border: '2px solid #FFE5EC',
                  zIndex: 2,
                  alignSelf: 'center',
                  maxWidth: '92%',
                  textAlign: 'center',
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#2D3142', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FontAwesomeIcon icon={faCommentDots} style={{ color: '#FF477E' }} />
                  <span>{speechBubble}</span>
                </Typography>
              </Box>

              {/* Interactive SVG Scene */}
              <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', mt: 1 }}>
                <svg
                  viewBox="0 0 460 250"
                  width="100%"
                  height="250"
                  style={{ maxWidth: 460, overflow: 'visible' }}
                  role="img"
                  aria-label="Interactive Kids Playground"
                >
                  {/* Rainbow */}
                  <g
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('rainbow', ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'])}
                  >
                    <path d="M 105 145 A 125 110 0 0 1 355 145" fill="none" stroke="#FF6B6B" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                    <path d="M 115 145 A 115 100 0 0 1 345 145" fill="none" stroke="#FFB703" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                    <path d="M 125 145 A 105 90 0 0 1 335 145" fill="none" stroke="#06D6A0" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                    <path d="M 135 145 A 95 80 0 0 1 325 145" fill="none" stroke="#4EA8DE" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
                  </g>

                  {/* Rotating Sun */}
                  <g
                    transform="translate(360, 12)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('sun', ['#FFB703', '#FFD166', '#FB8500'])}
                  >
                    <g className="hero-sun">
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                        <line
                          key={angle}
                          x1="45"
                          y1="8"
                          x2="45"
                          y2="18"
                          stroke="#FFB703"
                          strokeWidth="4"
                          strokeLinecap="round"
                          transform={`rotate(${angle} 45 45)`}
                        />
                      ))}
                    </g>
                    <circle cx="45" cy="45" r="22" fill="#FFD166" stroke="#FFB703" strokeWidth="3" />
                    <circle cx="38" cy="42" r="2.5" fill="#2D3142" />
                    <circle cx="52" cy="42" r="2.5" fill="#2D3142" />
                    <path d="M 39 50 Q 45 55 51 50" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
                  </g>

                  {/* Clouds */}
                  <g className="hero-cloud">
                    <g fill="#FFFFFF" opacity="0.95">
                      <circle cx="62" cy="46" r="18" />
                      <circle cx="82" cy="40" r="22" />
                      <circle cx="104" cy="47" r="16" />
                      <rect x="60" y="45" width="46" height="18" rx="9" />
                    </g>
                    <g fill="#FFFFFF" opacity="0.9" transform="translate(175, -10)">
                      <circle cx="62" cy="46" r="15" />
                      <circle cx="80" cy="41" r="18" />
                      <circle cx="98" cy="47" r="14" />
                    </g>
                  </g>

                  {/* Cartoon Girl (Tara) */}
                  <g
                    transform="translate(88, 92)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('girl', ['#FF6B9D', '#FF9EBB', '#FFD166'])}
                  >
                    {/* Pigtails */}
                    <circle cx="14" cy="34" r="12" fill="#4A2C2A" />
                    <circle cx="66" cy="34" r="12" fill="#4A2C2A" />
                    {/* Head */}
                    <circle cx="40" cy="40" r="24" fill="#FFD6BA" />
                    <path d="M 16 36 Q 40 12 64 36" fill="#4A2C2A" />
                    {/* Eyes & Smile */}
                    <circle cx="32" cy="40" r="3" fill="#2D3142" />
                    <circle cx="48" cy="40" r="3" fill="#2D3142" />
                    <circle cx="27" cy="46" r="3.5" fill="#FF9EBB" opacity="0.7" />
                    <circle cx="53" cy="46" r="3.5" fill="#FF9EBB" opacity="0.7" />
                    <path d="M 33 49 Q 40 55 47 49" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Dress */}
                    <path d="M 24 64 L 56 64 L 64 114 L 16 114 Z" fill="#FF6B9D" rx="8" />
                    {/* Waving Left Arm */}
                    <path
                      className="hero-wave"
                      d="M 24 72 L 4 50"
                      stroke="#FFD6BA"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    {/* Right Arm */}
                    <path d="M 56 72 L 70 92" stroke="#FFD6BA" strokeWidth="9" strokeLinecap="round" />
                    {/* Legs */}
                    <line x1="32" y1="114" x2="32" y2="132" stroke="#FFD6BA" strokeWidth="8" strokeLinecap="round" />
                    <line x1="48" y1="114" x2="48" y2="132" stroke="#FFD6BA" strokeWidth="8" strokeLinecap="round" />
                    <rect x="24" y="128" width="14" height="7" rx="3.5" fill="#6C63FF" />
                    <rect x="42" y="128" width="14" height="7" rx="3.5" fill="#6C63FF" />
                  </g>

                  {/* Cartoon Boy (Aarav) */}
                  <g
                    transform="translate(272, 92)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('boy', ['#4ECDC4', '#4EA8DE', '#06D6A0'])}
                  >
                    {/* Head & Hair */}
                    <circle cx="40" cy="40" r="24" fill="#F4C29F" />
                    <path d="M 16 34 Q 30 10 64 32 Q 52 22 16 34 Z" fill="#2D3142" />
                    <circle cx="32" cy="40" r="3" fill="#2D3142" />
                    <circle cx="48" cy="40" r="3" fill="#2D3142" />
                    <path d="M 33 49 Q 40 55 47 49" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Shirt */}
                    <rect x="22" y="64" width="36" height="36" rx="10" fill="#4ECDC4" />
                    {/* Shorts */}
                    <rect x="24" y="96" width="32" height="18" rx="6" fill="#4EA8DE" />
                    {/* Left Arm */}
                    <path d="M 22 72 L 8 92" stroke="#F4C29F" strokeWidth="9" strokeLinecap="round" />
                    {/* Waving Right Arm */}
                    <path
                      className="hero-wave-boy"
                      d="M 58 72 L 76 50"
                      stroke="#F4C29F"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    {/* Legs */}
                    <line x1="32" y1="114" x2="32" y2="132" stroke="#F4C29F" strokeWidth="8" strokeLinecap="round" />
                    <line x1="48" y1="114" x2="48" y2="132" stroke="#F4C29F" strokeWidth="8" strokeLinecap="round" />
                    <rect x="24" y="128" width="14" height="7" rx="3.5" fill="#FF6B9D" />
                    <rect x="42" y="128" width="14" height="7" rx="3.5" fill="#FF6B9D" />
                  </g>

                  {/* Bouncing Soccer Ball */}
                  <g
                    className="hero-ball"
                    transform="translate(205, 178)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('ball', ['#2D3142', '#FFFFFF', '#06D6A0'])}
                  >
                    <circle cx="20" cy="20" r="19" fill="#FFFFFF" stroke="#2D3142" strokeWidth="2.5" />
                    <polygon points="20,10 28,16 25,26 15,26 12,16" fill="#2D3142" />
                    <line x1="20" y1="10" x2="20" y2="2" stroke="#2D3142" strokeWidth="2" />
                    <line x1="28" y1="16" x2="37" y2="14" stroke="#2D3142" strokeWidth="2" />
                    <line x1="12" y1="16" x2="3" y2="14" stroke="#2D3142" strokeWidth="2" />
                  </g>

                  {/* ABC Blocks */}
                  <g
                    transform="translate(18, 172)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('blocks', ['#FF6B9D', '#FFB703', '#6C63FF'])}
                  >
                    <rect x="0" y="24" width="28" height="28" rx="6" fill="#FFB703" stroke="#FFF" strokeWidth="2" />
                    <text x="14" y="44" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFF" fontFamily="Fredoka, sans-serif">A</text>
                    <rect x="30" y="24" width="28" height="28" rx="6" fill="#6C63FF" stroke="#FFF" strokeWidth="2" />
                    <text x="44" y="44" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFF" fontFamily="Fredoka, sans-serif">B</text>
                    <rect x="15" y="-4" width="28" height="28" rx="6" fill="#FF6B9D" stroke="#FFF" strokeWidth="2" />
                    <text x="29" y="16" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#FFF" fontFamily="Fredoka, sans-serif">C</text>
                  </g>

                  {/* Teddy Bear */}
                  <g
                    className="hero-float"
                    transform="translate(382, 168)"
                    style={{ cursor: 'pointer' }}
                    onClick={() => triggerSurprise('teddy', ['#C68B59', '#FF6B9D', '#FFD166'])}
                  >
                    <circle cx="14" cy="14" r="9" fill="#C68B59" />
                    <circle cx="42" cy="14" r="9" fill="#C68B59" />
                    <circle cx="14" cy="14" r="5" fill="#F3C6A5" />
                    <circle cx="42" cy="14" r="5" fill="#F3C6A5" />
                    <circle cx="28" cy="24" r="18" fill="#C68B59" />
                    <ellipse cx="28" cy="29" rx="8" ry="6" fill="#F3C6A5" />
                    <circle cx="22" cy="20" r="2.5" fill="#2D3142" />
                    <circle cx="34" cy="20" r="2.5" fill="#2D3142" />
                    <circle cx="28" cy="27" r="3" fill="#4A2C2A" />
                    <ellipse cx="28" cy="50" rx="16" ry="15" fill="#C68B59" />
                    <ellipse cx="28" cy="51" rx="9" ry="9" fill="#F3C6A5" />
                  </g>
                </svg>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
