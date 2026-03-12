import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthService } from './service/auth.service';
import { UserService } from './service/user/user.service';
import { UsersService } from './users/users.service';
import { UsersService } from './service/users.service';

@Module({
  providers: [UsersService, AuthService, UserService],
  controllers: [UsersController]
})
export class UsersModule {}
