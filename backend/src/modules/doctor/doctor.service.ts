import { Injectable, OnModuleInit } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { DynamoDBService } from '../database/dynamodb.service';

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialties: string[];
  createdAt: string;
}

export interface CreateDoctorInput {
  name: string;
  email: string;
  specialties: string[];
}

// Alapértelmezett orvosok
const DEFAULT_DOCTORS: CreateDoctorInput[] = [
  {
    name: 'Dr. Kovács István',
    email: 'kovacs.istvan@clinic.hu',
    specialties: ['Belgyógyászat', 'Kardiológia'],
  },
  {
    name: 'Dr. Nagy Eszter',
    email: 'nagy.eszter@clinic.hu',
    specialties: ['Bőrgyógyászat', 'Allergológia'],
  },
  {
    name: 'Dr. Szabó Péter',
    email: 'szabo.peter@clinic.hu',
    specialties: ['Ortopédia', 'Traumatológia'],
  },
];

@Injectable()
export class DoctorService implements OnModuleInit {
  private readonly tableName = process.env.DOCTORS_TABLE || 'clinic-backend-doctors-dev';
  private seeded = false;

  constructor(private readonly dynamoDBService: DynamoDBService) {}

  async onModuleInit() {
    await this.seedDoctorsIfEmpty();
  }

  private async seedDoctorsIfEmpty(): Promise<void> {
    if (this.seeded) return;
    
    try {
      const existingDoctors = await this.dynamoDBService.scan<Doctor>(this.tableName);
      
      if (existingDoctors.length === 0) {
        console.log('🌱 Seeding default doctors...');
        for (const doctorInput of DEFAULT_DOCTORS) {
          await this.createDoctor(doctorInput);
        }
        console.log('✅ Default doctors created successfully');
      }
      
      this.seeded = true;
    } catch (error) {
      console.warn('⚠️ Could not seed doctors (table may not exist yet):', error);
    }
  }

  async createDoctor(input: CreateDoctorInput): Promise<Doctor> {
    const doctor: Doctor = {
      id: uuidv4(),
      ...input,
      createdAt: new Date().toISOString(),
    };
    return this.dynamoDBService.put<Doctor>(this.tableName, doctor);
  }

  async listDoctors(): Promise<Doctor[]> {
    // Ensure seeding happened before listing
    await this.seedDoctorsIfEmpty();
    return this.dynamoDBService.scan<Doctor>(this.tableName);
  }

  async getDoctor(id: string): Promise<Doctor | null> {
    return this.dynamoDBService.get<Doctor>(this.tableName, { id });
  }

  async deleteDoctor(id: string): Promise<boolean> {
    await this.dynamoDBService.delete(this.tableName, { id });
    return true;
  }
}
