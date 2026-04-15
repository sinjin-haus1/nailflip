import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID } from '@nestjs/graphql';

export type NailPhotoDocument = NailPhoto & Document;

@Schema({ timestamps: true })
@ObjectType()
export class NailPhoto {
  @Field(() => ID)
  _id: string;

  @Prop({ required: true })
  @Field()
  userId: string;

  @Prop({ required: true })
  @Field()
  url: string;

  @Prop({ default: 'before' })
  @Field()
  type: 'before' | 'after';

  @Prop()
  @Field({ nullable: true })
  description?: string;

  @Prop()
  @Field({ nullable: true })
  style?: string; // GEL, ACRYLIC, FRENCH, ART, MINIMALIST

  @Field({ nullable: true })
  createdAt?: Date;
}

export const NailPhotoSchema = SchemaFactory.createForClass(NailPhoto);

@Schema({ timestamps: true })
@ObjectType()
export class NailSession {
  @Field(() => ID)
  _id: string;

  @Prop({ required: true })
  @Field()
  userId: string;

  @Prop({ type: [NailPhotoSchema], default: [] })
  @Field(() => [NailPhoto])
  photos: NailPhoto[];

  @Prop()
  @Field({ nullable: true })
  style?: string;

  @Prop({ default: 'pending' })
  @Field()
  status: 'pending' | 'processing' | 'done' | 'failed';

  @Field({ nullable: true })
  createdAt?: Date;
}

export const NailSessionSchema = SchemaFactory.createForClass(NailSession);
