# NailFlip
**Faceless AI video generator for nail technicians.**

Upload before &amp; after nail photos → get viral TikTok, Instagram Reels &amp; YouTube Shorts clips. No face needed.

## Quick Start

```bash
# Backend
cd nailflip
cp .env.example .env
# Fill in your API keys in .env
npm install
npm run start:dev

# Frontend
cd frontend
npm install
npm run dev
```

## What It Does

1. **Upload** — Before &amp; after nail photos via Cloudinary
2. **Generate** — FFmpeg-powered transformation video (5 styles: GEL, ACRYLIC, FRENCH, ART, MINIMALIST)
3. **Narrate** — AI voice hook (OpenAI TTS-1 / ElevenLabs)
4. **Post** — One-click to TikTok, Instagram Reels, YouTube Shorts

## Tech Stack
- NestJS + MongoDB + GraphQL
- Next.js 14 + Material UI
- FFmpeg + Cloudinary
- TikTok / Instagram / YouTube APIs

## Environment Variables
See `.env.example`

## Deploy
Render-ready — see `render.yaml`
