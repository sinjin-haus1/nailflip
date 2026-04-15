import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VideosService } from './videos.service';
import { VideosResolver } from './videos.resolver';
import { VideoGeneratorService } from './video-generator.service';
import { Video, VideoSchema } from './videos.schema';
import { NailsModule } from '../nails/nails.module';
import { AccountsModule } from '../accounts/accounts.module';
import { SocialModule } from '../social/social.module';
import { FfmpegModule } from '../ffmpeg/ffmpeg.module';
import { TtsModule } from '../tts/tts.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Video.name, schema: VideoSchema }]),
    NailsModule,
    AccountsModule,
    SocialModule,
    FfmpegModule,
    TtsModule,
  ],
  providers: [VideosService, VideosResolver, VideoGeneratorService],
  exports: [VideosService],
})
export class VideosModule {}
