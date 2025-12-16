import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DoctorsListComponent } from './doctors-list/doctors-list.component';

@NgModule({
  imports: [
    CommonModule,
    DoctorsListComponent,
    RouterModule.forChild([{ path: '', component: DoctorsListComponent }])
  ]
})
export class DoctorsModule {}
