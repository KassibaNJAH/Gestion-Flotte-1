import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AssuranceService } from '../services/assurance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Assurance } from '../models/assurance.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VehiculeService } from '../../vehicules/services/vehicule.service';
import { Vehicule } from '../../vehicules/models/vehicule.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-assurance-form',
  templateUrl: './assurance-form.component.html',
  styleUrls: ['./assurance-form.component.css'],
  providers: [DatePipe]
})
export class AssuranceFormComponent implements OnInit {
  assuranceForm: FormGroup;
  isEditMode = false;
  assuranceId: number | null = null;
  vehicules: Vehicule[] = [];
  today = new Date();
  showTraiteeField = false; // Nouvelle propriété pour contrôler l'affichage

  constructor(
    private fb: FormBuilder,
    private assuranceService: AssuranceService,
    private vehiculeService: VehiculeService,
    private route: ActivatedRoute,
    public router: Router,
    private snackBar: MatSnackBar,
    private datePipe: DatePipe
  ) {
    this.assuranceForm = this.fb.group({
      vehicule_id: ['', Validators.required],
      numero_contrat: ['', Validators.required],
      assureur: ['', Validators.required],
      date_debut: ['', Validators.required],
      date_fin: ['', Validators.required],
      prix: ['', [Validators.required, Validators.min(0)]],
      notes: [''],
      traitee: [false] // Valeur par défaut à false
    });
  }

  ngOnInit(): void {
    this.loadVehicules();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.assuranceId = +id;
        this.showTraiteeField = true; // Afficher le champ en mode édition
        this.loadAssuranceData(this.assuranceId);
      }
    });
  }

  loadVehicules(): void {
    this.vehiculeService.getVehicules().subscribe(
      (vehicules) => {
        this.vehicules = vehicules;
      },
      (error) => {
        console.error('Erreur lors du chargement des véhicules:', error);
        this.showError('Erreur lors du chargement des véhicules');
      }
    );
  }

  loadAssuranceData(id: number): void {
    this.assuranceService.getAssurance(id).subscribe(
      (assurance) => {
        this.assuranceForm.patchValue({
          vehicule_id: assurance.vehicule_id,
          numero_contrat: assurance.numero_contrat,
          assureur: assurance.assureur,
          date_debut: this.formatDateForInput(assurance.date_debut),
          date_fin: this.formatDateForInput(assurance.date_fin),
          prix: assurance.prix,
          notes: assurance.notes,
          traitee: assurance.traitee
        });
      },
      (error) => {
        console.error('Erreur lors du chargement de l\'assurance:', error);
        this.showError('Erreur lors du chargement de l\'assurance');
      }
    );
  }

  onSubmit(): void {
    if (this.assuranceForm.valid) {
      const formData = this.prepareFormData();

      const operation = this.isEditMode && this.assuranceId
        ? this.assuranceService.updateAssurance(this.assuranceId, formData)
        : this.assuranceService.createAssurance(formData);

      operation.subscribe({
        next: () => {
          this.showSuccess(
            `Assurance ${this.isEditMode ? 'mise à jour' : 'créée'} avec succès`
          );
          this.router.navigate(['/assurances']);
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.showError(
            `Erreur lors de ${this.isEditMode ? 'la mise à jour' : 'la création'} de l'assurance`
          );
        }
      });
    }
  }

  private prepareFormData(): any {
    const formValue = this.assuranceForm.value;
    return {
      ...formValue,
      // Forcer traitee à false si c'est une nouvelle assurance
      traitee: this.isEditMode ? formValue.traitee : false,
      date_debut: this.formatDateForBackend(formValue.date_debut),
      date_fin: this.formatDateForBackend(formValue.date_fin)
    };
  }

  private formatDateForInput(date: string): string {
    return this.datePipe.transform(date, 'yyyy-MM-dd') || '';
  }

  private formatDateForBackend(date: string): string {
    return this.datePipe.transform(date, 'yyyy-MM-dd') || '';
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: ['error-snackbar']
    });
  }
}