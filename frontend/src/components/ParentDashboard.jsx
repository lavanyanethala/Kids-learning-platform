import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  MenuItem,
  Divider,
  Chip,
  IconButton,
} from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faShieldHalved, faClock, faPlus, faBook } from '@fortawesome/free-solid-svg-icons';
import { translations } from '../utils/translations';

export default function ParentDashboard({
  open,
  language,
  settings,
  contentList,
  onSaveSettings,
  onAddContent,
  onDeleteContent,
  onClose,
}) {
  const t = translations[language] || translations.en;
  const [limitMinutes, setLimitMinutes] = useState(settings?.screenTimeLimitMinutes || 30);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('video');
  const [itemLang, setItemLang] = useState('en');
  const [ageGroup, setAgeGroup] = useState('all');
  const [youtubeId, setYoutubeId] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [description, setDescription] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleSaveTime = async () => {
    await onSaveSettings({ screenTimeLimitMinutes: Number(limitMinutes) });
    setStatusMsg('Screen time limit updated!');
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAddContent({
      title: title.trim(),
      type,
      language: itemLang,
      ageGroup,
      youtubeId: youtubeId.trim(),
      lyrics: lyrics.trim(),
      description: description.trim(),
    });
    setTitle('');
    setYoutubeId('');
    setLyrics('');
    setDescription('');
    setStatusMsg('Safe content added!');
    setTimeout(() => setStatusMsg(''), 2500);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: '28px' } }}>
      <DialogTitle sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1.2 }}>
        <FontAwesomeIcon icon={faShieldHalved} style={{ color: '#6C63FF' }} />
        <span>{t.parentDashTitle}</span>
      </DialogTitle>
      <DialogContent dividers>
        {statusMsg && (
          <Chip label={statusMsg} color="success" sx={{ mb: 2, fontWeight: 700 }} />
        )}

        {/* Screen Time Setting */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1.2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <FontAwesomeIcon icon={faClock} style={{ color: '#4ECDC4' }} />
            <span>{t.screenTimeSetting}</span>
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              type="number"
              size="small"
              inputProps={{ min: 5, max: 180 }}
              value={limitMinutes}
              onChange={(e) => setLimitMinutes(e.target.value)}
              sx={{ width: 140 }}
            />
            <Button variant="contained" color="secondary" onClick={handleSaveTime}>
              {t.saveSettings}
            </Button>
          </Box>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        {/* Add Safe Content */}
        <Box component="form" onSubmit={handleAdd} sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <FontAwesomeIcon icon={faPlus} style={{ color: '#FF6B9D' }} />
            <span>{t.addSafeContent}</span>
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
              gap: 2,
            }}
          >
            <TextField
              required
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField select label="Type" value={type} onChange={(e) => setType(e.target.value)}>
              <MenuItem value="video">Safe Video</MenuItem>
              <MenuItem value="poem">Poem / Rhyme</MenuItem>
              <MenuItem value="song">Kids Song</MenuItem>
            </TextField>
            <TextField select label="Language" value={itemLang} onChange={(e) => setItemLang(e.target.value)}>
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="te">తెలుగు (Telugu)</MenuItem>
              <MenuItem value="hi">हिंदी (Hindi)</MenuItem>
            </TextField>
            <TextField select label="Age Track" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
              <MenuItem value="all">All Years</MenuItem>
              <MenuItem value="0-1">1st Year (0–1)</MenuItem>
              <MenuItem value="1-2">2nd Year (1–2)</MenuItem>
              <MenuItem value="2-3">3rd Year (2–3)</MenuItem>
              <MenuItem value="3-4">4th Year (3–4)</MenuItem>
              <MenuItem value="4-5+">5th Year (4–5+)</MenuItem>
            </TextField>
            <TextField
              label="YouTube Video ID (optional)"
              placeholder="e.g. hq3yfQnllfQ"
              value={youtubeId}
              onChange={(e) => setYoutubeId(e.target.value)}
            />
            <TextField
              label="Short Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Box>
          <TextField
            fullWidth
            multiline
            rows={2}
            label="Poem / Song Lyrics (optional)"
            value={lyrics}
            onChange={(e) => setLyrics(e.target.value)}
            sx={{ mt: 2 }}
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Add Safe Item
          </Button>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        {/* Existing Content List */}
        <Typography variant="h6" sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <FontAwesomeIcon icon={faBook} style={{ color: '#FFB703' }} />
          <span>Library Items ({contentList.length})</span>
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxHeight: 220, overflowY: 'auto' }}>
          {contentList.map((item) => (
            <Box
              key={item._id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1.2,
                borderRadius: '14px',
                backgroundColor: '#F8F9FA',
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {item.emoji} {item.title} ({item.type} · {item.language.toUpperCase()})
              </Typography>
              <IconButton size="small" color="error" onClick={() => onDeleteContent(item._id)}>
                <FontAwesomeIcon icon={faTrash} size="sm" />
              </IconButton>
            </Box>
          ))}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button variant="contained" onClick={onClose}>
          {t.closeModal}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
