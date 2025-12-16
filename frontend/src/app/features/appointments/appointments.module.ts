import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppointmentsListComponent } from './appointments-list/appointments-list.component';

@NgModule({
  imports: [
    CommonModule,
    AppointmentsListComponent,
    RouterModule.forChild([{ path: '', component: AppointmentsListComponent }])
  ]
})
export class AppointmentsModule {}
