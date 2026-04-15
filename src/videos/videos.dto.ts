import { ObjectType, Field, ID, InputType, ArgsType } from '@nestjs/graphql';
import { Video, VideoFormat, VideoStyle } from './videos.schema';

@ObjectType()
export class VideoOutput {
  @Field(() => ID, { nullable: true })
  _id?: string;

  @Field({ nullable: true })
  userId?: string;

  @Field({ nullable: true })
  nailSessionId?: string;

  @Field({ nullable: true })
  cloudinaryUrl?: string;

  @Field({ nullable: true })
  videoUrl?: string;

  @Field({ nullable: true })
  thumbnailUrl?: string;

  @Field({ nullable: true })
  style?: VideoStyle;

  @Field({ nullable: true })
  format?: VideoFormat;

  @Field({ nullable: true })
  status?: string;

  @Field({ nullable: true })
  createdAt?: Date;
}

@InputType()
export class CreateVideoInput {
  @Field()
  userId: string;

  @Field()
  nailSessionId: string;

  @Field()
  style: VideoStyle;

  @Field()
  format: VideoFormat;
}
