import { ObjectType, Field, ID, InputType } from '@nestjs/graphql';
import { SocialAccount } from './accounts.schema';

@InputType()
export class CreateAccountInput {
  @Field()
  userId: string;

  @Field()
  platform: 'tiktok' | 'instagram' | 'youtube';

  @Field({ nullable: true })
  accessToken?: string;

  @Field({ nullable: true })
  refreshToken?: string;

  @Field({ nullable: true })
  accountId?: string;
}

@ObjectType()
export class SocialAccountOutput {
  @Field(() => ID)
  _id: string;

  @Field()
  userId: string;

  @Field()
  platform: string;

  @Field({ nullable: true })
  accountId?: string;

  @Field()
  isActive: boolean;

  @Field({ nullable: true })
  createdAt?: Date;
}
