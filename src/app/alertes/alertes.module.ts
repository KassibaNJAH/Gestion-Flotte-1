import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePipe } from '@angular/common';
import { AlertesRoutingModule } from 'src/app/alertes/alertes-routing.module';

// Angular Material Modules
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';

// Components
import { AlertesMenuComponent } from './alertes-menu/alertes-menu.component';
import { AlertesPageComponent } from './alertes-page/alertes-page.component';
import { AlertesComponent } from './alertes.component'; 

@NgModule({
  declarations: [
    AlertesMenuComponent,
    AlertesPageComponent,
    AlertesComponent 
  ],
  imports: [
    CommonModule,
    AlertesRoutingModule, 
    // Angular Material Modules
    MatIconModule,        // For mat-icon
    MatButtonModule,      // For mat-button
    MatMenuModule,        // For mat-menu
    MatBadgeModule,       // For mat-badge
    MatTooltipModule,     // For matTooltip
    MatDividerModule,     // For mat-divider
    MatProgressSpinnerModule, // For mat-spinner
    MatSnackBarModule,
    MatDialogModule
  ],
  exports: [
    AlertesMenuComponent,
    AlertesComponent // Export if needed
  ],
  providers: [DatePipe] // Provide DatePipe here
})
export class AlertesModule { }