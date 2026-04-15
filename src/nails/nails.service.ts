import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { NailSession, NailPhoto, NailPhotoDocument } from './nails.schema';

@Injectable()
export class NailsService {
  constructor(
    @InjectModel(NailSession.name) private nailSessionModel: Model<NailSession>,
    @InjectModel(NailPhoto.name) private nailPhotoModel: Model<NailPhotoDocument>,
  ) {}

  async createSession(userId: string): Promise<NailSession> {
    const session = new this.nailSessionModel({ userId });
    return session.save();
  }

  async addPhoto(
    sessionId: string,
    url: string,
    type: 'before' | 'after',
    style?: string,
  ): Promise<NailSession> {
    const photo = new this.nailPhotoModel({ url, type, style });
    return this.nailSessionModel.findByIdAndUpdate(
      sessionId,
      { $push: { photos: photo }, $set: { style } },
      { new: true },
    );
  }

  async getSession(sessionId: string): Promise<NailSession | null> {
    return this.nailSessionModel.findById(sessionId);
  }

  async getSessionsByUser(userId: string): Promise<NailSession[]> {
    return this.nailSessionModel.find({ userId }).sort({ createdAt: -1 });
  }

  async updateStatus(sessionId: string, status: string): Promise<NailSession | null> {
    return this.nailSessionModel.findByIdAndUpdate(sessionId, { status }, { new: true });
  }
}
