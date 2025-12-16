import { Resolver, Mutation, Args, Query, ObjectType, Field, ID } from '@nestjs/graphql';
import { PatientService, Patient as PatientEntity } from './patient.service';

@ObjectType()
class Patient {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  email: string;
}

@Resolver(() => Patient)
export class PatientResolver {
  constructor(private readonly patientService: PatientService) {}

  @Mutation(() => Patient)
  async registerPatient(
    @Args('name') name: string,
    @Args('email') email: string
  ): Promise<PatientEntity> {
    return this.patientService.registerPatient({ name, email });
  }

  @Query(() => [Patient])
  async patients(): Promise<PatientEntity[]> {
    return this.patientService.listPatients();
  }
}
