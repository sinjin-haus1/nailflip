import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { VideosService } from './videos.service';
import { VideoGeneratorService } from './video-generator.service';
import { VideoOutput, CreateVideoInput } from './videos.dto';

@Resolver()
export class VideosResolver {
  constructor(
    private readonly videosService: VideosService,
    private readonly videoGeneratorService: VideoGeneratorService,
  ) {}

  @Mutation(() => VideoOutput)
  async createVideo(
    @Args('input') input: CreateVideoInput,
  ): Promise<VideoOutput> {
    return this.videosService.createVideo(
      input.userId,
      input.nailSessionId,
      input.style,
      input.format,
    ) as any;
  }

  @Mutation(() => VideoOutput)
  async generateNailVideo(
    @Args('nailSessionId') nailSessionId: string,
    @Args('userId') userId: string,
    @Args('style') style: string,
    @Args('format') format: string,
  ): Promise<VideoOutput> {
    const result = await this.videoGeneratorService.generateVideo(
      nailSessionId,
      userId,
      style,
      format as any,
    );
    return { videoUrl: result.videoUrl, thumbnailUrl: result.thumbnailUrl } as any;
  }

  @Query(() => VideoOutput, { nullable: true })
  async video(@Args('videoId') videoId: string): Promise<VideoOutput | null> {
    return this.videosService.getVideo(videoId) as any;
  }

  @Query(() => [VideoOutput])
  async videosByUser(@Args('userId') userId: string): Promise<VideoOutput[]> {
    return this.videosService.getVideosByUser(userId) as any;
  }
}
