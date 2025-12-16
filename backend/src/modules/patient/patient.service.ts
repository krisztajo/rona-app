import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface Patient {
  id: string;
  name: string;
  email: string;
}

export interface RegisterPatientInput {
  name: string;
  email: string;
}

@Injectable()
export class PatientService {
  private readonly patients = new Map<string, Patient>();

  async registerPatient(input: RegisterPatientInput): Promise<Patient> {
    const id = uuidv4();
    const patient: Patient = { id, ...input };
    this.patients.set(id, patient);
    return patient;
  }

  async listPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values());
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }
}
