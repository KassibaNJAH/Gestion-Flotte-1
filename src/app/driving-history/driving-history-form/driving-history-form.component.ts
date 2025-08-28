import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DrivingHistoryService } from 'src/app/driving-history/services/driving-history.service';
import { DriverService } from 'src/app/drivers/services/driver.service';
import { VehiculeService } from 'src/app/vehicules/services/vehicule.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-driving-history-form',
  templateUrl: './driving-history-form.component.html',
  styleUrls: ['./driving-history-form.component.css']
})
export class DrivingHistoryFormComponent implements OnInit {
  historyForm: FormGroup;
  historyTypes: any[] = [];
  drivers: any[] = [];
  vehicles: any[] = [];
  loading = false;

  constructor(
    private fb: FormBuilder,
    private historyService: DrivingHistoryService,
    private driverService: DriverService,
    private vehiculeService: VehiculeService,
    private dialogRef: MatDialogRef<DrivingHistoryFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.historyForm = this.fb.group({
      type: ['', Validators.required],
      date: ['', Validators.required],
      driver_id: ['', Validators.required],
      vehicule_id: ['', Validators.required],
      description: ['']
    });

    this.historyTypes = this.historyService.getHistoryTypes();
  }

  ngOnInit(): void {
 
    this.loadVehicles();

    if (this.data.mode === 'edit' && this.data.history) {
      this.historyForm.patchValue({
        ...this.data.history,
        date: new Date(this.data.history.date)
      });
    }
  }

  

  loadVehicles(): void {
    this.vehiculeService.getVehicules().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles; // Direct assignment
      },
      error: (error) => {
        this.snackBar.open('Erreur lors du chargement des véhicules', 'Fermer', { duration: 3000 });
      }
    });
  }

  onSubmit(): void {
    if (this.historyForm.invalid) {
      return;
    }

    this.loading = true;
    const formData = this.historyForm.value;
    formData.date = formData.date.toISOString().split('T')[0];

    if (this.data.mode === 'create') {
      this.historyService.create(formData).subscribe({
        next: () => {
          this.snackBar.open('Historique créé avec succès', 'Fermer', { duration: 3000 });
          this.dialogRef.close('success');
        },
        error: (error) => {
          this.snackBar.open('Erreur lors de la création', 'Fermer', { duration: 3000 });
          this.loading = false;
        }
      });
    } else {
      this.historyService.update(this.data.history.id, formData).subscribe({
        next: () => {
          this.snackBar.open('Historique mis à jour avec succès', 'Fermer', { duration: 3000 });
          this.dialogRef.close('success');
        },
        error: (error) => {
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', { duration: 3000 });
          this.loading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}