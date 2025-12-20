import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { DynamoDBService } from '../database/dynamodb.service';

export interface Patient {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface RegisterPatientInput {
  name: string;
  email: string;
}

@Injectable()
export class PatientService {
  private readonly tableName = process.env.PATIENTS_TABLE || 'clinic-backend-patients-dev';

  constructor(private readonly dynamoDBService: DynamoDBService) {}

  async registerPatient(input: RegisterPatientInput): Promise<Patient> {
    const patient: Patient = {
      id: uuidv4(),
      ...input,
      createdAt: new Date().toISOString(),
    };
    return this.dynamoDBService.put<Patient>(this.tableName, patient);
  }

  async listPatients(): Promise<Patient[]> {
    return this.dynamoDBService.scan<Patient>(this.tableName);
  }

  async getPatient(id: string): Promise<Patient | null> {
    return this.dynamoDBService.get<Patient>(this.tableName, { id });
  }

  async deletePatient(id: string): Promise<boolean> {
    await this.dynamoDBService.delete(this.tableName, { id });
    return true;
  }
}
