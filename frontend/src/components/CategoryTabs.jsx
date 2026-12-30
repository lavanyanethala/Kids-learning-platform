import React from 'react';
import { Box, Container, Chip } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLayerGroup,
  faBookOpen,
  faGamepad,
  faPuzzlePiece,
  faPalette,
  faFont,
  faFeatherPointed,
  faMusic,
  faVideo,
} from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';

const CATEGORY_ORDER = [
  { id: 'all', color: '#6C63FF', icon: faLayerGroup },
  { id: 'stories', color: '#FF6B9D', icon: faBookOpen },
  { id: 'games', color: '#4ECDC4', icon: faGamepad },
  { id: 'spelling', color: '#FFB703', icon: faPuzzlePiece },
  { id: 'drawing', color: '#06D6A0', icon: faPalette },
  { id: 'alphabet', color: '#FF8E53', icon: faFont },
  { id: 'poem', color: '#9B5DE5', icon: faFeatherPointed },
  { id: 'song', color: '#00BBF9', icon: faMusic },
  { id: 'video', color: '#F15BB5', icon: faVideo },
];

export default function CategoryTabs({ language, activeCategory, onSelectCategory }) {
  const t = translations[language] || translations.en;

  return (
    <Container maxWidth="lg" sx={{ pb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.2,
          justifyContent: { xs: 'flex-start', md: 'center' },
          backgroundColor: '#FFFFFF',
          p: 1.5,
          borderRadius: '24px',
          boxShadow: '0 6px 20px rgba(45, 49, 66, 0.06)',
          border: '2px solid #F3F4F8',
        }}
      >
        {CATEGORY_ORDER.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <Chip
              key={cat.id}
              icon={
                <FontAwesomeIcon
                  icon={cat.icon}
                  style={{ color: isActive ? '#FFFFFF' : cat.color, marginLeft: 10 }}
                />
              }
              label={t.categories[cat.id]}
              clickable
              onClick={() => onSelectCategory(cat.id)}
              sx={{
                px: 1.2,
                py: 2.3,
                fontSize: '0.95rem',
                backgroundColor: isActive ? cat.color : '#F8F9FA',
                color: isActive ? '#FFFFFF' : '#2D3142',
                border: isActive ? `2px solid ${cat.color}` : '2px solid transparent',
                boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.12)' : 'none',
                transition: 'all 0.18s ease',
                '&:hover': {
                  backgroundColor: isActive ? cat.color : '#EEF0F4',
                  transform: 'translateY(-1px)',
                },
              }}
            />
          );
        })}
      </Box>
    </Container>
  );
}
