import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVolumeHigh } from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';
import { speakText, stopSpeaking } from '../utils/speechHelper';

export default function PoemReaderModal({ open, item, language, onClose }) {
  const t = translations[language] || translations.en;

  useEffect(() => {
    if (!open) stopSpeaking();
  }, [open]);

  if (!item) return null;

  const handleClose = () => {
    stopSpeaking();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '28px' } }}>
      <DialogTitle sx={{ textAlign: 'center', pt: 3 }}>
        <Typography sx={{ fontSize: '3rem', mb: 0.5 }}>{item.emoji}</Typography>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#2D3142' }}>
          {item.title}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Box
          sx={{
            backgroundColor: item.color || '#FFF8E1',
            borderRadius: '20px',
            p: 3,
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              whiteSpace: 'pre-line',
              lineHeight: 1.85,
              color: '#2D3142',
              fontWeight: 600,
            }}
          >
            {item.lyrics || item.description}
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', gap: 1.5, pb: 3 }}>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<FontAwesomeIcon icon={faVolumeHigh} />}
          onClick={() => speakText(item.lyrics || item.title, item.language || language)}
        >
          {t.readAloud}
        </Button>
        <Button variant="outlined" onClick={handleClose}>
          {t.closeModal}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
