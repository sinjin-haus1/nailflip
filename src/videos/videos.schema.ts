import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type VideoDocument = Video & Document;

export enum VideoStyle {
  GEL = 'GEL',
  ACRYLIC = 'ACRYLIC',
  FRENCH = 'FRENCH',
  ART = 'ART',
  MINIMALIST = 'MINIMALIST',
}

export enum VideoFormat {
  TIKTOK = 'TIKTOK',
  INSTAGRAM = 'INSTAGRAM',
  YOUTUBE = 'YOUTUBE',
}

@Schema({ timestamps: true })
@ObjectType()
export class Video {
  @Field(() => ID)
  _id: string;

  @Prop({ required: true })
  @Field()
  userId: string;

  @Prop({ required: true })
  @Field()
  nailSessionId: string;

  @Prop({ required: true })
  @Field()
  cloudinaryUrl: string;

  @Prop()
  @Field()
  cloudinaryPublicId: string;

  @Prop()
  @Field()
  style: VideoStyle;

  @Prop()
  @Field()
  format: VideoFormat;

  @Prop()
  @Field({ nullable: true })
  thumbnailUrl?: string;

  @Prop({ default: 'pending' })
  @Field()
  status: 'pending' | 'generating' | 'done' | 'failed';

  @Field({ nullable: true })
  createdAt?: Date;
}

export const VideoSchema = SchemaFactory.createForClass(Video);
