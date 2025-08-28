import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DriverService } from 'src/app/drivers/services/driver.service';
import { VehiculeService } from 'src/app/vehicules/services/vehicule.service';

@Component({
  selector: 'app-driver-form',
  templateUrl: './driver-form.component.html',
  styleUrls: ['./driver-form.component.css']
})
// driver-form.component.ts
export class DriverFormComponent implements OnInit {
  driverForm: FormGroup;
  isEditMode = false;
  hidePassword = true;
  hideNewPassword = true;
  vehicules: any[] = [];

  constructor(
    private fb: FormBuilder,
    private driverService: DriverService,
    private vehiculeService: VehiculeService,
    public router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.driverForm = this.fb.group({});
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.loadDriver(params['id']);
      }
      this.initForm();
    });

    this.loadVehicules();
  }

  initForm(): void {
    this.driverForm = this.fb.group({
      name: ['', Validators.required],
      license_number: ['', Validators.required],
      phone: ['', Validators.maxLength(20)],
      email: ['', [Validators.required, Validators.email]],
      password: ['', !this.isEditMode ? Validators.required : null, Validators.minLength(8)],
      new_password: ['', Validators.minLength(8)],
      address: [''],
      is_active: [true],
      vehicule_id: ['']
    });
  }


  loadDriver(id: string): void {
    this.driverService.getDriver(id).subscribe({
      next: (driver) => {
        this.driverForm.patchValue(driver);
        this.driverForm.get('password')?.clearValidators();
      },
      error: (err) => {
        this.snackBar.open('Erreur lors du chargement du conducteur', 'Fermer', { duration: 3000 });
      }
    });
  }

  loadVehicules(): void {
    this.vehiculeService.getVehicules().subscribe({
      next: (vehicules) => {
        this.vehicules = vehicules;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des véhicules', err);
      }
    });
  }

  onSubmit(): void {
    if (this.driverForm.invalid) return;

    const formData = this.driverForm.value;
    if (this.isEditMode) {
      // Mise à jour du conducteur
      if (formData.new_password) {
        formData.password = formData.new_password;
      }
      delete formData.new_password;
      
      this.driverService.updateDriver(formData).subscribe({
        next: () => {
          this.snackBar.open('Conducteur mis à jour avec succès', 'Fermer', { duration: 3000 });
          this.router.navigate(['/drivers']);
        },
        error: (err) => {
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', { duration: 3000 });
        }
      });
    } else {
      // Création d'un nouveau conducteur
      this.driverService.createDriver(formData).subscribe({
        next: () => {
          this.snackBar.open('Conducteur créé avec succès', 'Fermer', { duration: 3000 });
          this.router.navigate(['/drivers']);
        },
        error: (err) => {
          this.snackBar.open('Erreur lors de la création', 'Fermer', { duration: 3000 });
        }
      });
    }
  }
}