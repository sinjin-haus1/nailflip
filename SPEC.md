# NailFlip — SPEC.md

## What
**NailFlip** is a faceless AI video generator for nail technicians.
Upload before/after nail photos → generate viral TikTok/Reels/Shorts transformation clips.

## Problem It Solves
Nail technicians have stunning transformation work but no time/video skills to create social content.
The #nailtok niche is massive and trending (Jan 2026: "Viral Nail Trends: TikTok Manis Taking Over").
Competitors require face in video or manual editing. NailFlip is fully faceless.

## Target Audience
- Nail technicians (gel, acrylic, nail art specialists)
- ~400K+ nail techs in US, $8-10B industry
- Heavily Vietnamese/Korean entrepreneur demographic — extremely active on TikTok
- Mobile-first, limited video editing skills

## Trends Captured
- `nailtok`, `nailtransformation`, `nailartiktok`
- `gelnails`, `acrylicnails`, `manicure`, `naildesign`
- Before/after transformation format proven viral on TikTok

## Features (MVP)
1. **Photo Upload** — Upload before & after nail photos (Cloudinary)
2. **Video Generation** — FFmpeg scene generation with 5 nail styles (GEL, ACRYLIC, FRENCH, ART, MINIMALIST)
3. **Voice Narration** — TTS hook (OpenAI TTS-1 / ElevenLabs fallback)
4. **Social Auto-Post** — TikTok API, Instagram Graph API, YouTube Data API
5. **Format Selection** — 9:16 (TikTok/Shorts), 1:1 (Instagram), 16:9 (YouTube)

## Tech Stack
- **Backend:** NestJS + MongoDB + GraphQL (Apollo)
- **Frontend:** Next.js 14 + Material UI (dark theme, hot pink palette)
- **Media:** Cloudinary (image/video storage), FFmpeg (scene generation)
- **APIs:** TikTok, Instagram Graph, YouTube Data v3
- **TTS:** OpenAI TTS-1 (ElevenLabs fallback)

## Architecture
```
nailflip/
├── src/
│   ├── nails/       — NailSession, NailPhoto schemas + CRUD
│   ├── videos/      — Video schema + VideoGeneratorService
│   ├── accounts/    — Social account connections
│   ├── social/      — TikTok, Instagram, YouTube API wrappers
│   ├── cloudinary/  — File upload service
│   ├── ffmpeg/      — Video scene generation
│   └── tts/         — Voice narration
└── frontend/        — Next.js + MUI dashboard
```

## Revenue Model
- Freemium: 3 free generations/month
- Pro: $19/mo unlimited generations + auto-post to all platforms
- Target: $5K-$10K/month from nail tech niche

## Competitive Edge
- Only tool built specifically for nail techs (beauty-adjacent tools like HairFlip, LashFusion exist — nail is the gap)
- Fully faceless (vs. competitors requiring face)
- One-click TikTok/IG/YT posting

## Status
- [x] NestJS scaffold + modules
- [x] Frontend scaffold
- [ ] Deploy (needs API keys)
