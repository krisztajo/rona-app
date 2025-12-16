import * as jwksRsa from 'jwks-rsa';
import * as jwt from 'jsonwebtoken';

export interface CognitoUser {
  sub: string;
  email?: string;
  'cognito:username'?: string;
  aud?: string;
  [key: string]: unknown;
}

// Helper to handle CommonJS/ESM interop
const jwksRsaFn = (jwksRsa as any).default ?? jwksRsa;

export class CognitoVerifier {
  private readonly jwksClient: jwksRsa.JwksClient;
  private readonly region: string;
  private readonly userPoolId: string;
  private readonly clientId?: string;

  constructor(region: string, userPoolId: string, clientId?: string) {
    this.region = region;
    this.userPoolId = userPoolId;
    this.clientId = clientId;
    const jwksUri = `https://cognito-idp.${this.region}.amazonaws.com/${this.userPoolId}/.well-known/jwks.json`;
    this.jwksClient = jwksRsaFn({ jwksUri, cache: true, rateLimit: true });
  }

  private async getSigningKey(kid: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      this.jwksClient.getSigningKey(kid, (err: Error | null, key?: jwksRsa.SigningKey) => {
        if (err || !key) return reject(err ?? new Error('No signing key found'));
        const signingKey = key.getPublicKey();
        resolve(signingKey);
      });
    });
  }

  async verifyToken(token: string): Promise<CognitoUser> {
    if (!token) throw new Error('No token provided');
    const decodedHeader = jwt.decode(token, { complete: true });
    if (!decodedHeader || typeof decodedHeader === 'string' || !decodedHeader.header) {
      throw new Error('Invalid token');
    }
    const kid = decodedHeader.header.kid;
    if (!kid) throw new Error('Token missing kid header');
    
    const signingKey = await this.getSigningKey(kid);
    const payload = jwt.verify(token, signingKey, { algorithms: ['RS256'] }) as CognitoUser;

    // Optionally verify audience (aud) if clientId provided
    if (this.clientId && payload.aud && payload.aud !== this.clientId) {
      throw new Error('Token audience mismatch');
    }
    return payload;
  }
}
