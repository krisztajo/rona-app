import { Injectable, Logger } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  ScanCommand,
  DeleteCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';

@Injectable()
export class DynamoDBService {
  private readonly docClient: DynamoDBDocumentClient;
  private readonly logger = new Logger(DynamoDBService.name);

  constructor() {
    this.logger.log(`Initializing DynamoDB client for region: ${process.env.AWS_REGION || 'eu-central-1'}`);
    
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'eu-central-1',
      // Lokális fejlesztéshez (opcionális)
      ...(process.env.IS_OFFLINE && {
        endpoint: 'http://localhost:8000',
      }),
    });

    this.docClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: {
        removeUndefinedValues: true,
      },
    });
  }

  async put<T>(tableName: string, item: T): Promise<T> {
    try {
      this.logger.log(`PUT to table: ${tableName}`);
      await this.docClient.send(
        new PutCommand({
          TableName: tableName,
          Item: item as Record<string, any>,
        }),
      );
      return item;
    } catch (error) {
      this.logger.error(`PUT error on ${tableName}:`, error);
      throw error;
    }
  }

  async get<T>(tableName: string, key: Record<string, any>): Promise<T | null> {
    try {
      const result = await this.docClient.send(
        new GetCommand({
          TableName: tableName,
          Key: key,
        }),
      );
      return (result.Item as T) || null;
    } catch (error) {
      this.logger.error(`GET error on ${tableName}:`, error);
      throw error;
    }
  }

  async scan<T>(tableName: string): Promise<T[]> {
    try {
      this.logger.log(`SCAN table: ${tableName}`);
      const result = await this.docClient.send(
        new ScanCommand({
          TableName: tableName,
        }),
      );
      this.logger.log(`SCAN result count: ${result.Items?.length || 0}`);
      return (result.Items as T[]) || [];
    } catch (error) {
      this.logger.error(`SCAN error on ${tableName}:`, error);
      throw error;
    }
  }

  async query<T>(
    tableName: string,
    indexName: string,
    keyCondition: string,
    expressionValues: Record<string, any>,
  ): Promise<T[]> {
    try {
      const result = await this.docClient.send(
        new QueryCommand({
          TableName: tableName,
          IndexName: indexName,
          KeyConditionExpression: keyCondition,
          ExpressionAttributeValues: expressionValues,
        }),
      );
      return (result.Items as T[]) || [];
    } catch (error) {
      this.logger.error(`QUERY error on ${tableName}:`, error);
      throw error;
    }
  }

  async delete(tableName: string, key: Record<string, any>): Promise<void> {
    try {
      await this.docClient.send(
        new DeleteCommand({
          TableName: tableName,
          Key: key,
        }),
      );
    } catch (error) {
      this.logger.error(`DELETE error on ${tableName}:`, error);
      throw error;
    }
  }
}
