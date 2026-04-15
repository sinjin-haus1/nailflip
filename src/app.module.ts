import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

import { NailsModule } from './nails/nails.module';
import { VideosModule } from './videos/videos.module';
import { AccountsModule } from './accounts/accounts.module';
import { SocialModule } from './social/social.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { FfmpegModule } from './ffmpeg/ffmpeg.module';
import { TtsModule } from './tts/tts.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/nailflip'),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: process.env.NODE_ENV !== 'production',
    }),
    NailsModule,
    VideosModule,
    AccountsModule,
    SocialModule,
    CloudinaryModule,
    FfmpegModule,
    TtsModule,
  ],
})
export class AppModule {}
