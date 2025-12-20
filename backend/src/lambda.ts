import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ExpressAdapter } from '@nestjs/platform-express';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const express = require('express');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const serverless = require('serverless-http');

let cachedHandler: any;

async function bootstrap() {
  if (!cachedHandler) {
    const expressApp = express();
    const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp), {
      logger: ['error', 'warn', 'log'],
    });
    app.enableCors({
      origin: '*',
      methods: 'GET,POST,OPTIONS',
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    });
    await app.init();
    cachedHandler = serverless(expressApp);
  }
  return cachedHandler;
}

export const handler = async (event: any, context: any) => {
  console.log('Lambda invoked with event:', JSON.stringify(event));
  try {
    const handlerFn = await bootstrap();
    const result = await handlerFn(event, context);
    console.log('Lambda response status:', result.statusCode);
    return result;
  } catch (error) {
    console.error('Lambda error:', error);
    throw error;
  }
};
