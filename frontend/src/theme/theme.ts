'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#E91E8C', // Hot pink — nail/makeup energy
      light: '#F48FB1',
      dark: '#AD1457',
    },
    secondary: {
      main: '#FF69B4',
    },
    background: {
      default: '#0D0D0F',
      paper: '#161619',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B8',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
