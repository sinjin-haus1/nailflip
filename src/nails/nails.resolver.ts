import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { NailsService } from './nails.service';
import { NailSessionOutput, AddPhotoInput } from './nails.dto';

@Resolver()
export class NailsResolver {
  constructor(private readonly nailsService: NailsService) {}

  @Mutation(() => NailSessionOutput)
  async createNailSession(
    @Args('userId') userId: string,
  ): Promise<NailSessionOutput> {
    return this.nailsService.createSession(userId) as any;
  }

  @Mutation(() => NailSessionOutput)
  async addNailPhoto(
    @Args('input') input: AddPhotoInput,
  ): Promise<NailSessionOutput> {
    return this.nailsService.addPhoto(
      input.sessionId,
      input.url,
      input.type,
      input.style,
    ) as any;
  }

  @Query(() => NailSessionOutput, { nullable: true })
  async nailSession(
    @Args('sessionId') sessionId: string,
  ): Promise<NailSessionOutput | null> {
    return this.nailsService.getSession(sessionId) as any;
  }

  @Query(() => [NailSessionOutput])
  async nailSessions(
    @Args('userId') userId: string,
  ): Promise<NailSessionOutput[]> {
    return this.nailsService.getSessionsByUser(userId) as any;
  }
}
