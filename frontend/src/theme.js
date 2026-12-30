import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B9D',
      light: '#FF9EBB',
      dark: '#E0487B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4ECDC4',
      light: '#81ECEC',
      dark: '#2BB3A9',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FFB703',
      light: '#FFD166',
      dark: '#E09F00',
    },
    success: {
      main: '#06D6A0',
      light: '#6FFFE9',
      dark: '#05B384',
    },
    info: {
      main: '#6C63FF',
      light: '#A29BFE',
      dark: '#524AE3',
    },
    background: {
      default: '#FFFDF7',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2D3142',
      secondary: '#5C6478',
    },
  },
  typography: {
    fontFamily: "'Nunito', 'Fredoka', sans-serif",
    h1: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 700 },
    h2: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 600 },
    h4: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 600 },
    h5: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 600 },
    h6: { fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 600 },
    button: {
      fontFamily: "'Fredoka', 'Nunito', sans-serif",
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 20,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '10px 22px',
          fontSize: '1rem',
          boxShadow: '0 4px 12px rgba(45, 49, 66, 0.08)',
          transition: 'transform 0.18s ease, box-shadow 0.18s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 16px rgba(45, 49, 66, 0.14)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: '0 8px 24px rgba(45, 49, 66, 0.07)',
          border: '2px solid rgba(255, 255, 255, 0.8)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontFamily: "'Fredoka', 'Nunito', sans-serif",
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
