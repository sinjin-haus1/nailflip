import { ObjectType, Field, ID, InputType, Arg } from '@nestjs/graphql';
import { NailPhoto, NailSession } from './nails.schema';

@InputType()
export class AddPhotoInput {
  @Field()
  sessionId: string;

  @Field()
  url: string;

  @Field()
  type: 'before' | 'after';

  @Field({ nullable: true })
  style?: string;
}

@ObjectType()
export class NailSessionOutput {
  @Field(() => ID)
  _id: string;

  @Field()
  userId: string;

  @Field(() => [NailPhoto])
  photos: NailPhoto[];

  @Field({ nullable: true })
  style?: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  createdAt?: Date;
}
