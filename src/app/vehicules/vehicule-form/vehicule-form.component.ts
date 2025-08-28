import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehiculeService } from '../services/vehicule.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Vehicule } from '../models/vehicule.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-vehicule-form',
  templateUrl: './vehicule-form.component.html',
  styleUrls: ['./vehicule-form.component.css']
})
export class VehiculeFormComponent implements OnInit {
  vehiculeForm: FormGroup;
  isEditMode = false;
  vehiculeId: number | null = null;
  currentYear: number = new Date().getFullYear();

  vehicleTypes = [
    { value: 'voiture', viewValue: 'Voiture' },
    { value: 'camion', viewValue: 'Camion' },
    { value: 'camionette', viewValue: 'Camionette' },
    { value: 'autre', viewValue: 'Autre' }
  ];

  constructor(
    private fb: FormBuilder,
    private vehiculeService: VehiculeService,
    private route: ActivatedRoute,
    public router: Router,
    private snackBar: MatSnackBar
  ) {
    this.vehiculeForm = this.fb.group({
      marque: ['', Validators.required],
      modele: ['', Validators.required],
      immatriculation: ['', Validators.required],
      annee: ['', [
        Validators.required,
        Validators.min(1900),
        Validators.max(this.currentYear + 1)
      ]],
      type: ['voiture', Validators.required],
      autre_type: [{ value: '', disabled: true }, Validators.required],
      date_achat: [''],
      kilometrage: ['', [Validators.min(0)]],
      carburant_type: [''],
      notes: ['']
    });

    this.setupTypeListener();
  }

  private setupTypeListener(): void {
    this.vehiculeForm.get('type')?.valueChanges.subscribe(type => {
      const customTypeControl = this.vehiculeForm.get('autre_type');
      
      if (type === 'autre') {
        customTypeControl?.enable();
      } else {
        customTypeControl?.disable();
        customTypeControl?.setValue('');
      }
      customTypeControl?.updateValueAndValidity();
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.vehiculeId = +id;
        this.loadVehiculeData(this.vehiculeId);
      }
    });
  }

  loadVehiculeData(id: number): void {
    this.vehiculeService.getVehicule(id).subscribe({
      next: (vehicule) => {
        this.patchFormWithVehiculeData(vehicule);
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.showError('Erreur lors du chargement du véhicule');
      }
    });
  }

  private patchFormWithVehiculeData(vehicule: Vehicule): void {
    const isStandardType = ['voiture', 'camion', 'camionette'].includes(vehicule.type);
    
    this.vehiculeForm.patchValue({
      marque: vehicule.marque,
      modele: vehicule.modele,
      immatriculation: vehicule.immatriculation,
      annee: vehicule.annee,
      type: isStandardType ? vehicule.type : 'autre',
      custom_type: isStandardType ? '' : vehicule.type,
      date_achat: vehicule.date_achat,
      kilometrage: vehicule.kilometrage,
      carburant_type: vehicule.carburant_type,
      notes: vehicule.notes
    });

    if (!isStandardType) {
      this.vehiculeForm.get('autre_type')?.enable();
    }
  }

  onSubmit(): void {
    if (this.vehiculeForm.invalid) {
      this.markAllAsTouched();
      return;
    }

    const formData = this.prepareFormData();
    const operation = this.isEditMode && this.vehiculeId
      ? this.vehiculeService.updateVehicule(this.vehiculeId, formData)
      : this.vehiculeService.createVehicule(formData);

    operation.subscribe({
      next: () => {
        this.showSuccess(this.isEditMode ? 'Véhicule mis à jour' : 'Véhicule créé');
        this.router.navigate(['/vehicules']);
      },
      error: (error) => this.handleError(error)
    });
  }

  private prepareFormData(): Vehicule {
    const formValue = this.vehiculeForm.value;
    
    return {
      marque: formValue.marque,
      modele: formValue.modele,
      immatriculation: formValue.immatriculation,
      annee: formValue.annee,
      type: formValue.type === 'autre' ? formValue.autre_type: formValue.type,
      date_achat: formValue.date_achat 
        ? new Date(formValue.date_achat).toISOString().split('T')[0]
        : undefined,
      kilometrage: formValue.kilometrage,
      carburant_type: formValue.carburant_type,
      notes: formValue.notes
    };
  }

  private markAllAsTouched(): void {
    Object.values(this.vehiculeForm.controls).forEach(control => {
      control.markAsTouched();
    });
    this.showError('Veuillez corriger les erreurs dans le formulaire');
  }

  private handleError(error: any): void {
    console.error('Erreur:', error);
    
    if (error.status === 422 && error.error?.errors) {
      const errors = Object.values(error.error.errors).flat().join('\n');
      this.showError(`Erreurs de validation:\n${errors}`);
    } else {
      this.showError(error.error?.message || 'Une erreur est survenue');
    }
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 5000,
      panelClass: ['error-snackbar']
    });
  }
}