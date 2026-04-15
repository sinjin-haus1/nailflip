import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SocialAccount, AccountDocument } from './accounts.schema';

@Injectable()
export class AccountsService {
  constructor(
    @InjectModel(SocialAccount.name) private accountModel: Model<AccountDocument>,
  ) {}

  async createAccount(data: Partial<SocialAccount>): Promise<SocialAccount> {
    const account = new this.accountModel(data);
    return account.save();
  }

  async getAccountsByUser(userId: string): Promise<SocialAccount[]> {
    return this.accountModel.find({ userId, isActive: true });
  }

  async getAccount(userId: string, platform: string): Promise<SocialAccount | null> {
    return this.accountModel.findOne({ userId, platform, isActive: true });
  }

  async deactivateAccount(accountId: string): Promise<SocialAccount | null> {
    return this.accountModel.findByIdAndUpdate(accountId, { isActive: false }, { new: true });
  }
}
