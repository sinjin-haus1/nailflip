import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as path from 'path';
import * as fs from 'fs';
import { execAsync } from '../utils/exec.util';

export type NailVideoStyle = 'GEL' | 'ACRYLIC' | 'FRENCH' | 'ART' | 'MINIMALIST';
export type VideoFormat = '9:16' | '1:1' | '16:9';

interface GenerateVideoOptions {
  beforeImageUrl: string;
  afterImageUrl: string;
  style: NailVideoStyle;
  format: VideoFormat;
  narrationPath?: string;
  musicPath?: string;
}

@Injectable()
export class FfmpegService {
  private ffmpegPath: string;

  constructor(private configService: ConfigService) {
    this.ffmpegPath = require('@ffmpeg-installer/ffmpeg').path;
  }

  async generateNailTransformation(
    options: GenerateVideoOptions,
  ): Promise<string> {
    const { beforeImageUrl, afterImageUrl, style, format, narrationPath } = options;
    const outputPath = `/tmp/nailflip_${Date.now()}.mp4`;

    const aspectFlags = this.getAspectFlags(format);
    const styleOverlay = this.getStyleOverlay(style);

    const narration = narrationPath ? `-i "${narrationPath}" -c:a aac -b:a 128k` : '';

    const filterComplex = `
      [0:v]scale=1080:1920${aspectFlags.scale},setsar=1[bg];
      [bg][1:v]overlay=0:0${styleOverlay.transition}[withTrans];
      [withTrans]drawtext=text='${style}':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=100:borderw=2:bordercolor=black[labeled];
      [labeled]${styleOverlay.colorGrade}[out]
    `.replace(/\s+/g, ' ').trim();

    const cmd = [
      `ffmpeg -y -loop 1 -i "${beforeImageUrl}" -i "${afterImageUrl}"`,
      narration ? `-i "${narrationPath}"` : '',
      `-filter_complex "${filterComplex}"`,
      `-map "[out]" ${narration ? '-map 2:a' : ''}`,
      `-c:v libx264 -preset fast -crf 23`,
      `-s 1080x1920 -r 30`,
      `-pix_fmt yuv420p`,
      `-shortest`,
      `"${outputPath}"`,
    ].filter(Boolean).join(' ');

    await execAsync(cmd);
    return outputPath;
  }

  async generateThumbnail(imageUrl: string): Promise<string> {
    const outputPath = `/tmp/nailflip_thumb_${Date.now()}.jpg`;
    const cmd = [
      `ffmpeg -y -i "${imageUrl}"`,
      `-ss 00:00:01 -vframes 1`,
      `-q:v 2`,
      `"${outputPath}"`,
    ].join(' ');
    await execAsync(cmd);
    return outputPath;
  }

  private getAspectFlags(format: VideoFormat): { scale: string } {
    switch (format) {
      case '1:1':
        return { scale: ':force_original_aspect_ratio=decrease,pad=1080:1080:(ow-iw)/2:(oh-ih)/2' };
      case '16:9':
        return { scale: ':force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2' };
      default: // 9:16
        return { scale: '' };
    }
  }

  private getStyleOverlay(style: NailVideoStyle): { transition: string; colorGrade: string } {
    const styles = {
      GEL: {
        transition: ',tpad=stop_mode=clone:stop_duration=1',
        colorGrade: ',eq=saturation=1.3:contrast=1.1',
      },
      ACRYLIC: {
        transition: ',tpad=stop_mode=clone:stop_duration=1',
        colorGrade: ',eq=brightness=0.05:saturation=1.2',
      },
      FRENCH: {
        transition: ',tpad=stop_mode=clone:stop_duration=1',
        colorGrade: ',eq=saturation=0.9:contrast=1.15',
      },
      ART: {
        transition: ',tpad=stop_mode=clone:stop_duration=1',
        colorGrade: ',eq=saturation=1.5:contrast=1.2:vibrance=0.5',
      },
      MINIMALIST: {
        transition: ',tpad=stop_mode=clone:stop_duration=1',
        colorGrade: ',eq=saturation=0.85:contrast=1.05',
      },
    };
    return styles[style] || styles['GEL'];
  }
}
