import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { CognitoVerifier } from './cognito.strategy';

@Injectable()
export class AuthGuard implements CanActivate {
  private verifier: CognitoVerifier;
  constructor() {
    const region = process.env.COGNITO_REGION || 'eu-central-1';
    const userPoolId = process.env.COGNITO_USER_POOL_ID || 'us-east-1_example';
    const clientId = process.env.COGNITO_CLIENT_ID;
    this.verifier = new CognitoVerifier(region, userPoolId, clientId);
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = GqlExecutionContext.create(context).getContext();
    const auth = ctx.req ? ctx.req.headers.authorization : ctx.headers.authorization;
    if (!auth) throw new UnauthorizedException('Missing Authorization header');
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : auth;
    try {
      const user = await this.verifier.verifyToken(token);
      ctx.user = user;
      return true;
    } catch (err) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
