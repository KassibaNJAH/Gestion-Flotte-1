import { Component } from '@angular/core';
import { AlerteService } from 'src/app/alertes/services/alerte.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-alertes',
  templateUrl: './alertes.component.html',
  styleUrls: ['./alertes.component.css'],
  providers: [DatePipe]
})
export class AlertesComponent {
  
}