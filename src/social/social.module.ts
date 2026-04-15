import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { SocialService } from './social.service';

@Module({
  imports: [ConfigModule, HttpModule],
  providers: [SocialService],
  exports: [SocialService],
})
export class SocialModule {}
