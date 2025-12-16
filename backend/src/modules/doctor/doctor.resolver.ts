import { Resolver, Query, Mutation, Args, ObjectType, Field, ID } from '@nestjs/graphql';
import { DoctorService, Doctor as DoctorEntity } from './doctor.service';

@ObjectType()
class Doctor {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field()
  email: string;

  @Field(() => [String])
  specialties: string[];
}

@Resolver(() => Doctor)
export class DoctorResolver {
  constructor(private readonly doctorService: DoctorService) {}

  @Query(() => [Doctor])
  async doctors(): Promise<DoctorEntity[]> {
    return this.doctorService.listDoctors();
  }

  @Mutation(() => Doctor)
  async createDoctor(
    @Args('name') name: string,
    @Args('email') email: string,
    @Args({ name: 'specialties', type: () => [String] }) specialties: string[]
  ): Promise<DoctorEntity> {
    return this.doctorService.createDoctor({ name, email, specialties });
  }
}
