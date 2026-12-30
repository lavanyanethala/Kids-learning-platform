import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';

export default function VideoPlayerModal({ open, item, language, onClose }) {
  const t = translations[language] || translations.en;
  if (!item) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '28px' } }}>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {item.emoji} {item.title}
        </Typography>
        <Chip
          icon={<FontAwesomeIcon icon={faShieldHalved} style={{ color: '#FFFFFF', marginLeft: 10 }} />}
          label="Safe Kid Mode"
          color="success"
          size="small"
        />
      </DialogTitle>
      <DialogContent>
        {item.youtubeId ? (
          <Box
            sx={{
              position: 'relative',
              paddingTop: '56.25%',
              borderRadius: '18px',
              overflow: 'hidden',
              backgroundColor: '#000',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${item.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 0,
              }}
            />
          </Box>
        ) : (
          <Typography variant="body1" sx={{ py: 3, textAlign: 'center' }}>
            {item.description}
          </Typography>
        )}
        {item.description && (
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary', fontWeight: 600 }}>
            {item.description}
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button variant="contained" onClick={onClose}>
          {t.closeModal}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
