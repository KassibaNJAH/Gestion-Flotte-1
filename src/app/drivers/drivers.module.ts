import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule } from '@angular/forms';

import { DriverListComponent } from './driver-list/driver-list.component';
import { DriverFormComponent } from './driver-form/driver-form.component';
import { DriverService } from 'src/app/drivers/services/driver.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
const routes: Routes = [
  { 
    path: '', 
    component: DriverListComponent 
  },
  { 
    path: 'new', 
    component: DriverFormComponent 
  },
  { 
    path: ':id/edit', 
    component: DriverFormComponent 
  },
  { 
    path: ':id', 
    component: DriverFormComponent,
    pathMatch: 'full' 
  }
];

@NgModule({
  declarations: [
    DriverListComponent,
    DriverFormComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    MatProgressBarModule ,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatChipsModule,
    MatCardModule
  ],
  providers: [
    DriverService
  ]
})
export class DriversModule { }