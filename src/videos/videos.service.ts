import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Video, VideoDocument, VideoFormat } from './videos.schema';

@Injectable()
export class VideosService {
  constructor(
    @InjectModel(Video.name) private videoModel: Model<VideoDocument>,
  ) {}

  async createVideo(userId: string, nailSessionId: string, style: string, format: VideoFormat): Promise<Video> {
    const video = new this.videoModel({ userId, nailSessionId, style, format });
    return video.save();
  }

  async updateVideo(videoId: string, updates: Partial<Video>): Promise<Video | null> {
    return this.videoModel.findByIdAndUpdate(videoId, updates, { new: true });
  }

  async getVideo(videoId: string): Promise<Video | null> {
    return this.videoModel.findById(videoId);
  }

  async getVideosByUser(userId: string): Promise<Video[]> {
    return this.videoModel.find({ userId }).sort({ createdAt: -1 });
  }
}
