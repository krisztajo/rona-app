import { Injectable, Logger } from '@nestjs/common';
import * as AWS from 'aws-sdk';

@Injectable()
export class CognitoService {
  private readonly logger = new Logger(CognitoService.name);
  private readonly cognito: AWS.CognitoIdentityServiceProvider;
  private readonly userPoolId: string;
  private readonly clientId: string;

  constructor() {
    const region = process.env.COGNITO_REGION || 'eu-central-1';
    this.userPoolId = process.env.COGNITO_USER_POOL_ID || '';
    this.clientId = process.env.COGNITO_CLIENT_ID || '';
    AWS.config.update({ region });
    this.cognito = new AWS.CognitoIdentityServiceProvider();
  }

  async signUp(email: string, password: string, name?: string) {
    const params: AWS.CognitoIdentityServiceProvider.SignUpRequest = {
      ClientId: this.clientId,
      Username: email,
      Password: password,
      UserAttributes: [
        { Name: 'email', Value: email },
      ],
    };
    if (name) params.UserAttributes.push({ Name: 'name', Value: name });
    this.logger.log(`Signing up user ${email}`);
    return this.cognito.signUp(params).promise();
  }

  async confirmSignUp(username: string, code: string) {
    const params: AWS.CognitoIdentityServiceProvider.ConfirmSignUpRequest = {
      ClientId: this.clientId,
      Username: username,
      ConfirmationCode: code,
    };
    return this.cognito.confirmSignUp(params).promise();
  }

  async adminCreateUser(username: string, email: string, temporaryPassword?: string) {
    const params: AWS.CognitoIdentityServiceProvider.AdminCreateUserRequest = {
      UserPoolId: this.userPoolId,
      Username: username,
      UserAttributes: [{ Name: 'email', Value: email }],
      TemporaryPassword: temporaryPassword,
    };
    return this.cognito.adminCreateUser(params).promise();
  }

  async signIn(username: string, password: string) {
    const params: AWS.CognitoIdentityServiceProvider.InitiateAuthRequest = {
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: this.clientId,
      AuthParameters: {
        USERNAME: username,
        PASSWORD: password,
      },
    };
    this.logger.log(`Initiating auth for ${username}`);
    return this.cognito.initiateAuth(params).promise();
  }
}
