import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DrivingHistoryComponent } from './driving-history.component';

const routes: Routes = [{ path: '', component: DrivingHistoryComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DrivingHistoryRoutingModule { }
