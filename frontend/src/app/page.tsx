'use client';
import { Box, Typography, Grid, Card, CardContent, CardActionArea, Chip, Button, Container, TextField } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import ShareIcon from '@mui/icons-material/Share';
import BrushIcon from '@mui/icons-material/Brush';

const STYLES = ['GEL', 'ACRYLIC', 'FRENCH', 'ART', 'MINIMALIST'];

export default function HomePage() {
  return (
    <Box>
      {/* Hero */}
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Chip label="AI-Powered" icon={<AutoAwesomeIcon />} sx={{ mb: 2, bgcolor: 'primary.dark' }} />
        <Typography variant="h2" sx={{ mb: 2, fontWeight: 800 }}>
          Turn Nail Photos Into
          <Typography component="span" variant="h2" color="primary" sx={{ ml: 1 }}>Viral Clips</Typography>
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Upload before &amp; after photos. NailFlip generates stunning faceless transformation videos for TikTok, Instagram &amp; YouTube — automatically.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" size="large" color="primary" startIcon={<UploadFileIcon />}>
            Upload Photos Free
          </Button>
          <Button variant="outlined" size="large" color="primary">
            Watch Demo
          </Button>
        </Box>
      </Box>

      {/* Style Cards */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Nail Styles</Typography>
        <Grid container spacing={2}>
          {STYLES.map((style) => (
            <Grid item xs={6} sm={4} md={2.4} key={style}>
              <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.06)' }}>
                <CardActionArea>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <BrushIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{style}</Typography>
                    <Typography variant="caption" color="text.secondary">Nail Art</Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* How It Works */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>How It Works</Typography>
        <Grid container spacing={3}>
          {[
            { step: '01', title: 'Upload', desc: 'Drop in your before & after nail photos. Pick your style — gel, acrylic, French, art, or minimalist.' },
            { step: '02', title: 'Generate', desc: 'NailFlip creates a stunning 9:16 transformation video with trending hooks, captions, and voiceover.' },
            { step: '03', title: 'Post', desc: 'One-click post to TikTok, Instagram Reels, or YouTube Shorts. No face. No editing skills needed.' },
          ].map(({ step, title, desc }) => (
            <Grid item xs={12} md={4} key={step}>
              <Card sx={{ bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.06)', height: '100%' }}>
                <CardContent>
                  <Typography variant="h3" color="primary.main" sx={{ fontWeight: 800, mb: 1 }}>{step}</Typography>
                  <Typography variant="h6" sx={{ mb: 1 }}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary">{desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA */}
      <Box sx={{ textAlign: 'center', py: 6, bgcolor: 'background.paper', borderRadius: 4, border: '1px solid rgba(255,255,255,0.06)' }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>Ready to Go Viral?</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Join nail techs turning transformations into viral content — without showing their face.
        </Typography>
        <Button variant="contained" size="large" color="primary" startIcon={<UploadFileIcon />}>
          Start Creating Free
        </Button>
      </Box>
    </Box>
  );
}
