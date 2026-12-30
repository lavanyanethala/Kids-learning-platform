import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMusic,
  faPlay,
  faBookOpen,
} from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';

export default function MediaLibrarySection({
  language,
  items,
  onWatchVideo,
  onReadPoem,
}) {
  const t = translations[language] || translations.en;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h4" sx={{ color: '#2D3142', mb: 0.5, display: 'flex', alignItems: 'center', gap: 1.2 }}>
          <FontAwesomeIcon icon={faMusic} style={{ color: '#9B5DE5' }} />
          <span>{t.mediaTitle}</span>
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          {t.mediaSubtitle}
        </Typography>
      </Box>

      {items.length === 0 ? (
        <Box
          sx={{
            p: 4,
            borderRadius: '24px',
            backgroundColor: '#FFFFFF',
            textAlign: 'center',
            border: '2px dashed #CBD5E1',
          }}
        >
          <Typography variant="h6" sx={{ color: 'text.secondary' }}>
            {t.noContent}
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 2.5,
          }}
        >
          {items.map((item) => (
            <Card
              key={item._id}
              sx={{
                backgroundColor: item.color || '#FFF8E1',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.2s ease',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography sx={{ fontSize: '2.5rem' }}>{item.emoji}</Typography>
                  <Box sx={{ display: 'flex', gap: 0.6 }}>
                    <Chip
                      label={item.type.toUpperCase()}
                      size="small"
                      sx={{ backgroundColor: '#FFFFFF', fontWeight: 700 }}
                    />
                    <Chip
                      label={item.language.toUpperCase()}
                      size="small"
                      sx={{ backgroundColor: '#FFFFFF', fontWeight: 700, color: '#6C63FF' }}
                    />
                  </Box>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#2D3142', mb: 0.8 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#5C6478', fontWeight: 600 }}>
                  {item.description}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                {item.youtubeId && (
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    startIcon={<FontAwesomeIcon icon={faPlay} />}
                    onClick={() => onWatchVideo(item)}
                  >
                    {t.watchVideo}
                  </Button>
                )}
                {(item.lyrics || item.type === 'poem') && (
                  <Button
                    variant="contained"
                    color="secondary"
                    size="small"
                    startIcon={<FontAwesomeIcon icon={faBookOpen} />}
                    onClick={() => onReadPoem(item)}
                  >
                    {t.readPoem}
                  </Button>
                )}
              </CardActions>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
}
