import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import BrushIcon from '@mui/icons-material/Brush';

export const metadata: Metadata = {
  title: 'NailFlip — Faceless AI Video for Nail Techs',
  description: 'Upload before/after nail photos. Get viral TikTok, Reels & Shorts clips — no face needed.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppBar position="static" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <Toolbar>
              <BrushIcon sx={{ color: 'primary.main', mr: 1 }} />
              <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
                NailFlip
              </Typography>
              <Button color="primary" variant="outlined" size="small" sx={{ mr: 1 }}>Login</Button>
              <Button color="primary" variant="contained" size="small">Get Started</Button>
            </Toolbar>
          </AppBar>
          <Container maxWidth="lg" sx={{ py: 4 }}>
            {children}
          </Container>
        </Providers>
      </body>
    </html>
  );
}
