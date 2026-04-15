import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { AccountsService } from './accounts.service';
import { SocialAccountOutput, CreateAccountInput } from './accounts.dto';

@Resolver()
export class AccountsResolver {
  constructor(private readonly accountsService: AccountsService) {}

  @Mutation(() => SocialAccountOutput)
  async connectSocialAccount(
    @Args('input') input: CreateAccountInput,
  ): Promise<SocialAccountOutput> {
    return this.accountsService.createAccount(input) as any;
  }

  @Query(() => [SocialAccountOutput])
  async socialAccounts(
    @Args('userId') userId: string,
  ): Promise<SocialAccountOutput[]> {
    return this.accountsService.getAccountsByUser(userId) as any;
  }

  @Mutation(() => SocialAccountOutput)
  async disconnectSocialAccount(
    @Args('accountId') accountId: string,
  ): Promise<SocialAccountOutput | null> {
    return this.accountsService.deactivateAccount(accountId) as any;
  }
}
