import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlertesPageComponent } from './alertes-page/alertes-page.component';

const routes: Routes = [
  { 
    path: '', 
    component: AlertesPageComponent 
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)], 
  exports: [RouterModule]
})
export class AlertesRoutingModule { }