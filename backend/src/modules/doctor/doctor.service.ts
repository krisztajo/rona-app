import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialties: string[];
}

export interface CreateDoctorInput {
  name: string;
  email: string;
  specialties: string[];
}

@Injectable()
export class DoctorService {
  private readonly doctors = new Map<string, Doctor>();

  async createDoctor(input: CreateDoctorInput): Promise<Doctor> {
    const id = uuidv4();
    const doctor: Doctor = { id, ...input };
    this.doctors.set(id, doctor);
    return doctor;
  }

  async listDoctors(): Promise<Doctor[]> {
    return Array.from(this.doctors.values());
  }

  async getDoctor(id: string): Promise<Doctor | undefined> {
    return this.doctors.get(id);
  }
}
