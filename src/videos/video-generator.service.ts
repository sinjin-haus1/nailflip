import { Injectable } from '@nestjs/common';
import { NailsService } from '../nails/nails.service';
import { VideosService } from '../videos/videos.service';
import { FfmpegService } from '../ffmpeg/ffmpeg.service';
import { TtsService } from '../tts/tts.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { SocialService } from '../social/social.service';
import { AccountsService } from '../accounts/accounts.service';
import { VideoFormat } from '../videos/videos.schema';

@Injectable()
export class VideoGeneratorService {
  constructor(
    private nailsService: NailsService,
    private videosService: VideosService,
    private ffmpegService: FfmpegService,
    private ttsService: TtsService,
    private cloudinaryService: CloudinaryService,
    private socialService: SocialService,
    private accountsService: AccountsService,
  ) {}

  async generateVideo(nailSessionId: string, userId: string, style: string, format: VideoFormat): Promise<{ videoUrl: string; thumbnailUrl: string }> {
    // 1. Get nail session
    const session = await this.nailsService.getSession(nailSessionId);
    if (!session || session.photos.length < 2) {
      throw new Error('Nail session must have at least a before and after photo');
    }

    const beforePhoto = session.photos.find(p => p.type === 'before');
    const afterPhoto = session.photos.find(p => p.type === 'after');
    if (!beforePhoto || !afterPhoto) {
      throw new Error('Both before and after photos are required');
    }

    // 2. Create video record
    const video = await this.videosService.createVideo(userId, nailSessionId, style, format);
    await this.videosService.updateVideo(video._id.toString(), { status: 'generating' });

    try {
      // 3. Generate TTS narration
      const narrationText = this.ttsService.getNailStyleNarrations(style);
      const narrationPath = await this.ttsService.generateNarration(narrationText);

      // 4. Generate video via FFmpeg
      const videoPath = await this.ffmpegService.generateNailTransformation({
        beforeImageUrl: beforePhoto.url,
        afterImageUrl: afterPhoto.url,
        style: style as any,
        format: format === 'TIKTOK' ? '9:16' : format === 'YOUTUBE' ? '16:9' : '1:1',
        narrationPath,
      });

      // 5. Upload to Cloudinary
      const { url: cloudinaryUrl, publicId } = await this.cloudinaryService.uploadFile(videoPath, 'nailflip/videos');

      // 6. Update video record
      await this.videosService.updateVideo(video._id.toString(), {
        cloudinaryUrl,
        cloudinaryPublicId: publicId,
        status: 'done',
      });

      return { videoUrl: cloudinaryUrl, thumbnailUrl: '' };
    } catch (error) {
      await this.videosService.updateVideo(video._id.toString(), { status: 'failed' });
      throw error;
    }
  }

  async postToSocial(videoId: string, platform: 'tiktok' | 'instagram' | 'youtube'): Promise<void> {
    const video = await this.videosService.getVideo(videoId);
    if (!video) throw new Error('Video not found');

    const account = await this.accountsService.getAccount(video.userId, platform);
    if (!account?.accessToken) throw new Error(`No ${platform} account connected`);

    const caption = `✨ ${video.style} nail transformation ✨\n\n#nailtok #nails #nailart #${video.style.toLowerCase()}nails #nailtech #manicure #naildesign`;

    if (platform === 'tiktok') {
      await this.socialService.postToTikTok(account.accessToken, account.accountId!, video.cloudinaryUrl, caption);
    } else if (platform === 'instagram') {
      await this.socialService.postToInstagram(account.accessToken, account.accountId!, video.cloudinaryUrl, caption);
    } else if (platform === 'youtube') {
      await this.socialService.postToYouTube(account.accessToken, video.cloudinaryUrl, `${video.style} Nail Transformation`, caption, ['nails', 'nailart', 'nailtech']);
    }
  }
}
