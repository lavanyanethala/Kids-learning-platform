import React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  Chip,
  Select,
  MenuItem,
  FormControl,
  Container,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faStar,
  faClock,
  faLock,
  faLanguage,
} from '@fortawesome/free-solid-svg-icons';
import { LANGUAGES, translations } from '../utils/translations';

export default function Navbar({
  language,
  onLanguageChange,
  stars,
  remainingMinutes,
  onOpenParentGate,
}) {
  const t = translations[language] || translations.en;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(255, 253, 247, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '2px solid #FFE5EC',
        color: 'text.primary',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1.5,
            py: 1,
          }}
        >
          {/* Brand */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #FF6B9D 0%, #FFB703 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: '1.35rem',
                boxShadow: '0 4px 12px rgba(255, 107, 157, 0.3)',
              }}
            >
              <FontAwesomeIcon icon={faStar} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, lineHeight: 1.1, color: '#FF477E', fontSize: '1.25rem' }}
              >
                {t.brandName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>
                {t.brandTagline}
              </Typography>
            </Box>
          </Box>

          {/* Language Dropdown + Stats & Parent Zone */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.2 }}>
            <FormControl size="small">
              <Select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
                renderValue={(selected) => {
                  const found = LANGUAGES.find((l) => l.code === selected);
                  return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                      <FontAwesomeIcon icon={faLanguage} style={{ color: '#FF477E' }} />
                      <span>{t.languageLabel}:</span>
                      <strong>{found ? found.label : selected}</strong>
                    </Box>
                  );
                }}
                sx={{
                  borderRadius: '999px',
                  backgroundColor: '#FFF0F5',
                  fontFamily: "'Fredoka', 'Nunito', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  color: '#2D3142',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#FFC2D4',
                    borderWidth: 2,
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#FF6B9D',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#FF6B9D',
                  },
                }}
              >
                {LANGUAGES.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code} sx={{ fontWeight: 700 }}>
                    {lang.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Chip
              icon={<FontAwesomeIcon icon={faStar} style={{ color: '#FFB703', marginLeft: 10 }} />}
              label={`${stars} ${t.starsEarned}`}
              sx={{
                backgroundColor: '#FFF8E1',
                color: '#B27B00',
                border: '1.5px solid #FFE082',
              }}
            />
            <Chip
              icon={<FontAwesomeIcon icon={faClock} style={{ color: '#4ECDC4', marginLeft: 10 }} />}
              label={`${remainingMinutes}m`}
              title={t.screenTimeLabel}
              sx={{
                backgroundColor: '#E0F7FA',
                color: '#00796B',
                border: '1.5px solid #B2EBF2',
              }}
            />
            <Button
              variant="outlined"
              size="small"
              startIcon={<FontAwesomeIcon icon={faLock} />}
              onClick={onOpenParentGate}
              sx={{
                borderColor: '#6C63FF',
                color: '#6C63FF',
                fontWeight: 700,
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  backgroundColor: '#EDE7F6',
                },
              }}
            >
              {t.parentControls}
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
