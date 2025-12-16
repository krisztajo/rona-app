import { Module } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { CognitoService } from './cognito.service';
import { AuthResolver } from './auth.resolver';

@Module({
  providers: [AuthGuard, CognitoService, AuthResolver],
  exports: [AuthGuard, CognitoService],
})
export class AuthModule {}
