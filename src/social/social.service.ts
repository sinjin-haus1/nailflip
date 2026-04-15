import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class SocialService {
  constructor(private configService: ConfigService) {}

  // TikTok OAuth
  getTikTokAuthUrl(redirectUri: string): string {
    const appId = this.configService.get('TIKTOK_APP_ID');
    const scope = 'video.upload,video.publish';
    return `https://www.tiktok.com/v2/auth/authorize?client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code`;
  }

  async exchangeTikTokCode(code: string, redirectUri: string): Promise<{ access_token: string; open_id: string }> {
    const appId = this.configService.get('TIKTOK_APP_ID');
    const appSecret = this.configService.get('TIKTOK_APP_SECRET');
    const response = await axios.post('https://open.tiktokapis.com/v2/oauth/token/', {
      client_key: appId,
      client_secret: appSecret,
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
    }, { headers: { 'Content-Type': 'application/json' } });
    return response.data;
  }

  async postToTikTok(accessToken: string, openId: string, videoPath: string, title: string): Promise<{ video_id: string }> {
    // Step 1: Initialize upload
    const initRes = await axios.post('https://open.tiktokapis.com/v2/video/upload/', {
      upload_type: 'upload',
      source_info: 'file',
    }, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    // Step 2: Actually post (TikTok API simplified)
    const postRes = await axios.post('https://open.tiktokapis.com/v2/video/data/', {
      video_id: initRes.data.video_id,
    }, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    return { video_id: postRes.data.video_id };
  }

  // Instagram Graph API
  async postToInstagram(accessToken: string, instagramAccountId: string, videoPath: string, caption: string): Promise<{ id: string }> {
    const containerRes = await axios.post(`https://graph.instagram.com/v18.0/${instagramAccountId}/media`, {
      media_type: 'REELS',
      video_url: videoPath,
      caption,
      share_to_feed: true,
    }, {
      params: { access_token: accessToken },
    });

    await axios.post(`https://graph.instagram.com/v18.0/${instagramAccountId}/media_publish`, {
      creation_id: containerRes.data.id,
    }, {
      params: { access_token: accessToken },
    });

    return { id: containerRes.data.id };
  }

  // YouTube Data API v3
  async postToYouTube(accessToken: string, videoPath: string, title: string, description: string, tags: string[]): Promise<{ videoId: string }> {
    const snippet = {
      snippet: { title, description, tags, categoryId: '22' },
      status: { privacyStatus: 'public', selfDeclaredMadeForKids: false },
    };

    const res = await axios.post('https://www.googleapis.com/upload/youtube/v3/videos', {
      parts: ['snippet', 'status'],
      ...snippet,
    }, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    return { videoId: res.data.id };
  }
}
