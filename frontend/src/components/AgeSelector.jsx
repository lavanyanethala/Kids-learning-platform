import React from 'react';
import { Box, Container, Typography, Card, CardActionArea, Chip } from '@mui/material';
import { translations } from '../utils/translations';

export default function AgeSelector({ language, selectedAge, onSelectAge }) {
  const t = translations[language] || translations.en;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2.5,
          gap: 1.5,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5 }}>
            {t.ageSectionTitle}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            {t.ageSectionSubtitle}
          </Typography>
        </Box>

        <Chip
          label={`🌟 ${t.allAges}`}
          clickable
          onClick={() => onSelectAge('all')}
          sx={{
            px: 1.5,
            py: 2.2,
            fontSize: '0.95rem',
            backgroundColor: selectedAge === 'all' ? '#6C63FF' : '#F3F4F8',
            color: selectedAge === 'all' ? '#FFFFFF' : '#2D3142',
            border: selectedAge === 'all' ? '2px solid #524AE3' : '2px solid transparent',
            '&:hover': {
              backgroundColor: selectedAge === 'all' ? '#524AE3' : '#E8EAF6',
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(5, 1fr)',
          },
          gap: 2,
        }}
      >
        {t.ages.map((age) => {
          const isSelected = selectedAge === age.id;
          return (
            <Card
              key={age.id}
              sx={{
                backgroundColor: age.color,
                border: isSelected ? '3px solid #FF6B9D' : '3px solid #FFFFFF',
                transform: isSelected ? 'translateY(-4px)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <CardActionArea
                onClick={() => onSelectAge(isSelected ? 'all' : age.id)}
                sx={{ p: 2, height: '100%', textAlign: 'center' }}
              >
                <Typography sx={{ fontSize: '2.4rem', mb: 0.5 }}>{age.emoji}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2D3142' }}>
                  {age.title}
                </Typography>
                <Chip
                  label={age.range}
                  size="small"
                  sx={{
                    my: 0.8,
                    backgroundColor: 'rgba(255,255,255,0.85)',
                    fontWeight: 700,
                    color: '#FF477E',
                  }}
                />
                <Typography variant="caption" display="block" sx={{ color: '#5C6478', fontWeight: 600 }}>
                  {age.desc}
                </Typography>
              </CardActionArea>
            </Card>
          );
        })}
      </Box>
    </Container>
  );
}
