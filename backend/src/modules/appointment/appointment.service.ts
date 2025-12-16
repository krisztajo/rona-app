import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  start: string;
  end: string;
  status: 'booked' | 'cancelled' | 'completed';
}

export interface BookAppointmentInput {
  doctorId: string;
  patientId: string;
  start: string;
  end: string;
}

@Injectable()
export class AppointmentService {
  private readonly appointments = new Map<string, Appointment>();

  async bookAppointment(input: BookAppointmentInput): Promise<Appointment> {
    const id = uuidv4();
    const appointment: Appointment = { id, status: 'booked', ...input };
    this.appointments.set(id, appointment);
    return appointment;
  }

  async listByDoctor(doctorId: string): Promise<Appointment[]> {
    return Array.from(this.appointments.values()).filter(a => a.doctorId === doctorId);
  }

  async listAll(): Promise<Appointment[]> {
    return Array.from(this.appointments.values());
  }
}
