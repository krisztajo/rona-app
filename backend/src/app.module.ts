import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { DatabaseModule } from './modules/database/database.module';
import { DoctorModule } from './modules/doctor/doctor.module';
import { PatientModule } from './modules/patient/patient.module';
import { AppointmentModule } from './modules/appointment/appointment.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      // Lambda-ban a schema fájlt kell használni (code-first generált)
      // autoSchemaFile nem működik Lambda read-only filesystem-en
      typePaths: [join(__dirname, '**/*.gql')],
      playground: true,
      introspection: true,
      context: ({ req }) => ({ req, headers: req?.headers, user: req?.user }),
    }),
    DatabaseModule,
    AuthModule,
    DoctorModule,
    PatientModule,
    AppointmentModule,
  ],
})
export class AppModule {}
