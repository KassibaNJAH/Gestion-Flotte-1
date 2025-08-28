import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoutsEntretiensComponent } from './couts-entretiens/couts-entretiens.component';


const routes: Routes = [
  { 
    path: 'vehicules', 
    loadChildren: () => import('./vehicules/vehicules.module').then(m => m.VehiculesModule) 
  },
  { 
    path: 'drivers', 
    loadChildren: () => import('./drivers/drivers.module').then(m => m.DriversModule) 
  },
  { 
    path: 'entretiens', 
    loadChildren: () => import('./entretiens/entretiens.module').then(m => m.EntretiensModule) 
  },
  { 
    path: 'assurances', 
    loadChildren: () => import('./assurances/assurances.module').then(m => m.AssurancesModule) 
  },
  { path: 'couts-entretiens', component: CoutsEntretiensComponent },
  { 
    path: 'controle-technique', 
    loadChildren: () => import('./controle-technique/controle-technique.module').then(m => m.ControleTechniqueModule) 
  },
  { 
    path: 'alertes', 
    loadChildren: () => import('./alertes/alertes.module').then(m => m.AlertesModule)
  },
  { path: 'driving-history', loadChildren: () => import('./driving-history/driving-history.module').then(m => m.DrivingHistoryModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }