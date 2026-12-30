import React, { useState, useMemo } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';

export default function ParentGateModal({ open, language, pin = '1234', onSuccess, onClose }) {
  const t = translations[language] || translations.en;
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');

  const mathProblem = useMemo(() => {
    const a = Math.floor(Math.random() * 6) + 4; // 4..9
    const b = Math.floor(Math.random() * 5) + 3; // 3..7
    return { a, b, sum: a + b };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = answer.trim();
    if (trimmed === String(mathProblem.sum) || trimmed === String(pin)) {
      setAnswer('');
      setError('');
      onSuccess();
    } else {
      setError('Incorrect answer or PIN. Try again!');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '28px' } }}>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <FontAwesomeIcon icon={faLock} style={{ color: '#6C63FF' }} />
          <span>{t.parentGateTitle}</span>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, textAlign: 'center' }}>
            {t.parentGateDesc}
          </Typography>
          <Box
            sx={{
              backgroundColor: '#EDE7F6',
              borderRadius: '16px',
              p: 2,
              textAlign: 'center',
              mb: 2,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#524AE3' }}>
              {mathProblem.a} + {mathProblem.b} = ?
            </Typography>
          </Box>
          <TextField
            fullWidth
            autoFocus
            label="Answer or PIN"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            error={Boolean(error)}
            helperText={error}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose}>{t.cancelBtn}</Button>
          <Button type="submit" variant="contained" color="info">
            {t.unlockBtn}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
