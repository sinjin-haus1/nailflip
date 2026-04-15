import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AccountsService } from './accounts.service';
import { AccountsResolver } from './accounts.resolver';
import { SocialAccount, SocialAccountSchema } from './accounts.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: SocialAccount.name, schema: SocialAccountSchema }]),
  ],
  providers: [AccountsService, AccountsResolver],
  exports: [AccountsService],
})
export class AccountsModule {}
