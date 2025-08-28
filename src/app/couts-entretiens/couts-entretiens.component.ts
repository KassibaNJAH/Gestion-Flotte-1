import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { saveAs } from 'file-saver';
import { CalculCoutService } from 'src/app/couts-entretiens/services/calcul-cout.service';

interface EntretienData {
  total: number;
  nombre_entretiens: number;
  par_vehicule: {
    [key: string]: {
      vehicule: { marque: string; modele: string };
      total: number;
      entretiens: {
        date_reelle: string;
        type_entretien: string;
        description?: string;
        cout: number;
        kilometrage?: number;
      }[];
    };
  };
}

@Component({
  selector: 'app-couts-entretiens',
  templateUrl: './couts-entretiens.component.html',
  styleUrls: ['./couts-entretiens.component.css']
})
export class CoutsEntretiensComponent implements OnInit {


  rapportForm: FormGroup;
  filtres: any = {};
  resultats: any = null;
  loading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private http: HttpClient, private calculCoutService: CalculCoutService) {
    this.rapportForm = this.fb.group({
      date_debut: [null],
      date_fin: [null],
      type_vehicule: [null],
      marque: [null],
      immatriculation: [null],
      conducteur: [null]
    }, { validator: this.atLeastOneValidator });
  }

  ngOnInit(): void {
    this.calculCoutService.getFiltres().subscribe(
    (data: any) => this.filtres = data,
    error => console.error(error)
  );
  }

  atLeastOneValidator(group: FormGroup) {
    const values = group.value;
    if (Object.keys(values).some(key => values[key] !== null && values[key] !== '')) {
      return null;
    }
    return { atLeastOneRequired: true };
  }

  // Dans votre composant Angular
genererRapport() {
  if (this.rapportForm.invalid) {
    this.errorMessage = 'Au moins un filtre doit être rempli';
    return;
  }

  this.loading = true;
  this.errorMessage = '';
  
  const formData = this.rapportForm.value;
  this.calculCoutService.calculerCoutTotal(formData).subscribe(
    (data: any) => {
      // Formatage des données pour affichage
      this.resultats = {
        ...data,
        entretiens: data.entretiens.map((e: any) => ({
          ...e,
          // Assurez-vous que le cout est bien un nombre
          cout: Number(e.cout) || 0
        }))
      };
      this.loading = false;
    },
    error => {
      this.errorMessage = error.error.message || 'Une erreur est survenue';
      this.loading = false;
    }
  );
}

  genererPDF(): void {
  if (this.rapportForm.invalid) {
    this.errorMessage = 'Au moins un filtre doit être rempli';
    return;
  }

  this.loading = true;
  this.errorMessage = '';

  this.calculCoutService.genererPDF(this.rapportForm.value).subscribe(
    (pdfBlob: Blob) => {
      const filename = `rapport_entretien_${new Date().toISOString().slice(0, 10)}.pdf`;
      saveAs(pdfBlob, filename);
      this.loading = false;
    },
    error => {
      console.error('Erreur génération PDF:', error);
      this.errorMessage = 'Erreur lors de la génération du PDF';
      this.loading = false;
    }
  );
}

  resetForm() {
    this.rapportForm.reset();
    this.resultats = null;
    this.errorMessage = '';
  }
  truncateText(text: string | undefined, limit: number = 50): string {
    if (!text) return '';
    if (text.length <= limit) return text;
    
    // Trouve le dernier espace avant la limite pour couper sur un mot complet
    const lastSpace = text.substring(0, limit).lastIndexOf(' ');
    const cutIndex = lastSpace > 0 ? lastSpace : limit;
    
       return text.substring(0, cutIndex) + '...';
  }
}


