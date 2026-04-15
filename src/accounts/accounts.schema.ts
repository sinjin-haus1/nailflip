import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type AccountDocument = SocialAccount & Document;

@Schema({ timestamps: true })
@ObjectType()
export class SocialAccount {
  @Field(() => ID)
  _id: string;

  @Prop({ required: true })
  @Field()
  userId: string;

  @Prop({ required: true, enum: ['tiktok', 'instagram', 'youtube'] })
  @Field()
  platform: 'tiktok' | 'instagram' | 'youtube';

  @Prop()
  @Field({ nullable: true })
  accessToken?: string;

  @Prop()
  @Field({ nullable: true })
  refreshToken?: string;

  @Prop()
  @Field({ nullable: true })
  accountId?: string; // platform-specific account ID

  @Prop({ default: true })
  @Field()
  isActive: boolean;

  @Field({ nullable: true })
  createdAt?: Date;
}

export const SocialAccountSchema = SchemaFactory.createForClass(SocialAccount);
