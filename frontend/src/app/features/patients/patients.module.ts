import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PatientsListComponent } from './patients-list/patients-list.component';
import { PatientRegisterComponent } from './patient-register/patient-register.component';

@NgModule({
  imports: [
    CommonModule,
    PatientsListComponent,
    PatientRegisterComponent,
    RouterModule.forChild([
      { path: '', component: PatientsListComponent },
      { path: 'register', component: PatientRegisterComponent },
    ])
  ]
})
export class PatientsModule {}
