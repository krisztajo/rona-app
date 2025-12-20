import { Injectable } from '@nestjs/common';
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

  constructor() {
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
    await this.docClient.send(
      new PutCommand({
        TableName: tableName,
        Item: item as Record<string, any>,
      }),
    );
    return item;
  }

  async get<T>(tableName: string, key: Record<string, any>): Promise<T | null> {
    const result = await this.docClient.send(
      new GetCommand({
        TableName: tableName,
        Key: key,
      }),
    );
    return (result.Item as T) || null;
  }

  async scan<T>(tableName: string): Promise<T[]> {
    const result = await this.docClient.send(
      new ScanCommand({
        TableName: tableName,
      }),
    );
    return (result.Items as T[]) || [];
  }

  async query<T>(
    tableName: string,
    indexName: string,
    keyCondition: string,
    expressionValues: Record<string, any>,
  ): Promise<T[]> {
    const result = await this.docClient.send(
      new QueryCommand({
        TableName: tableName,
        IndexName: indexName,
        KeyConditionExpression: keyCondition,
        ExpressionAttributeValues: expressionValues,
      }),
    );
    return (result.Items as T[]) || [];
  }

  async delete(tableName: string, key: Record<string, any>): Promise<void> {
    await this.docClient.send(
      new DeleteCommand({
        TableName: tableName,
        Key: key,
      }),
    );
  }
}
