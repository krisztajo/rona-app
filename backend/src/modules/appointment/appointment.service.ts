import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { DynamoDBService } from '../database/dynamodb.service';

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  start: string;
  end: string;
  status: 'booked' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface BookAppointmentInput {
  doctorId: string;
  patientId: string;
  start: string;
  end: string;
}

@Injectable()
export class AppointmentService {
  private readonly tableName = process.env.APPOINTMENTS_TABLE || 'clinic-backend-appointments-dev';

  constructor(private readonly dynamoDBService: DynamoDBService) {}

  async bookAppointment(input: BookAppointmentInput): Promise<Appointment> {
    const appointment: Appointment = {
      id: uuidv4(),
      status: 'booked',
      ...input,
      createdAt: new Date().toISOString(),
    };
    return this.dynamoDBService.put<Appointment>(this.tableName, appointment);
  }

  async listByDoctor(doctorId: string): Promise<Appointment[]> {
    return this.dynamoDBService.query<Appointment>(
      this.tableName,
      'doctorId-index',
      'doctorId = :doctorId',
      { ':doctorId': doctorId },
    );
  }

  async listByPatient(patientId: string): Promise<Appointment[]> {
    return this.dynamoDBService.query<Appointment>(
      this.tableName,
      'patientId-index',
      'patientId = :patientId',
      { ':patientId': patientId },
    );
  }

  async listAll(): Promise<Appointment[]> {
    return this.dynamoDBService.scan<Appointment>(this.tableName);
  }

  async getAppointment(id: string): Promise<Appointment | null> {
    return this.dynamoDBService.get<Appointment>(this.tableName, { id });
  }

  async cancelAppointment(id: string): Promise<Appointment | null> {
    const appointment = await this.getAppointment(id);
    if (!appointment) return null;
    
    const updated: Appointment = { ...appointment, status: 'cancelled' };
    return this.dynamoDBService.put<Appointment>(this.tableName, updated);
  }
}
