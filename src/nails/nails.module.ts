import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NailsService } from './nails.service';
import { NailsResolver } from './nails.resolver';
import { NailSession, NailSessionSchema, NailPhoto, NailPhotoSchema } from './nails.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: NailSession.name, schema: NailSessionSchema },
      { name: NailPhoto.name, schema: NailPhotoSchema },
    ]),
  ],
  providers: [NailsService, NailsResolver],
  exports: [NailsService],
})
export class NailsModule {}
