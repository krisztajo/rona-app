import { Resolver, Mutation, Args, Query, ObjectType, Field, ID } from '@nestjs/graphql';
import { AppointmentService, Appointment as AppointmentEntity } from './appointment.service';

@ObjectType()
class Appointment {
  @Field(() => ID)
  id: string;

  @Field()
  doctorId: string;

  @Field()
  patientId: string;

  @Field()
  start: string;

  @Field()
  end: string;

  @Field()
  status: string;
}

@Resolver(() => Appointment)
export class AppointmentResolver {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Mutation(() => Appointment)
  async bookAppointment(
    @Args('doctorId') doctorId: string,
    @Args('patientId') patientId: string,
    @Args('start') start: string,
    @Args('end') end: string
  ): Promise<AppointmentEntity> {
    return this.appointmentService.bookAppointment({ doctorId, patientId, start, end });
  }

  @Query(() => [Appointment])
  async appointmentsByDoctor(@Args('doctorId') doctorId: string): Promise<AppointmentEntity[]> {
    return this.appointmentService.listByDoctor(doctorId);
  }
}
