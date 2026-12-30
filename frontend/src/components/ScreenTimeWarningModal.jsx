import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';
import { translations } from '../utils/translations';

export default function ScreenTimeWarningModal({ open, language, onExtend, onClose }) {
  const t = translations[language] || translations.en;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '28px' } }}>
      <DialogTitle sx={{ textAlign: 'center', pt: 3 }}>
        <Typography sx={{ fontSize: '3.2rem' }}>⏰🌟</Typography>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#FF477E' }}>
          {t.screenTimeTitle}
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ textAlign: 'center' }}>
        <Typography variant="body1" sx={{ color: '#5C6478', fontWeight: 600 }}>
          {t.screenTimeMsg}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', flexDirection: 'column', gap: 1, pb: 3, px: 3 }}>
        <Button fullWidth variant="contained" color="secondary" onClick={onExtend}>
          {t.extendTime}
        </Button>
        <Button fullWidth variant="text" onClick={onClose}>
          {t.closeModal}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
