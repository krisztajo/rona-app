import { Resolver, Mutation, Args, ObjectType, Field } from '@nestjs/graphql';
import { CognitoService } from './cognito.service';

@ObjectType()
class AuthResponse {
  @Field()
  success: boolean;

  @Field({ nullable: true })
  message?: string;

  @Field({ nullable: true })
  accessToken?: string;

  @Field({ nullable: true })
  idToken?: string;
}

@Resolver()
export class AuthResolver {
  constructor(private readonly cognitoService: CognitoService) {}

  @Mutation(() => AuthResponse)
  async signUp(
    @Args('email') email: string,
    @Args('password') password: string,
    @Args('name', { nullable: true }) name?: string
  ): Promise<AuthResponse> {
    try {
      const result = await this.cognitoService.signUp(email, password, name);
      return { success: true, message: `User ${result.UserSub} created` };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }

  @Mutation(() => AuthResponse)
  async confirmSignUp(
    @Args('username') username: string,
    @Args('code') code: string
  ): Promise<AuthResponse> {
    try {
      await this.cognitoService.confirmSignUp(username, code);
      return { success: true, message: 'User confirmed' };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }

  @Mutation(() => AuthResponse)
  async signIn(
    @Args('username') username: string,
    @Args('password') password: string
  ): Promise<AuthResponse> {
    try {
      const result = await this.cognitoService.signIn(username, password);
      return {
        success: true,
        accessToken: result.AuthenticationResult?.AccessToken,
        idToken: result.AuthenticationResult?.IdToken,
      };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
}
