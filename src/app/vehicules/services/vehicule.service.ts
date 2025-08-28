import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; // Ajout de l'import manquant
import { Vehicule } from '../models/vehicule.model';

@Injectable({
  providedIn: 'root'
})
export class VehiculeService {
  private apiUrl = 'http://localhost:8000/api/vehicules';

  // Liste des types avec libellés affichables
  public static readonly VEHICLE_TYPES = [
    { value: 'voiture', label: 'Voiture' },
    { value: 'camion', label: 'Camion' },
    { value: 'camionette', label: 'Camionette' },
    { value: 'autre', label: 'Autre (à préciser)' }
  ];

  // Liste des valeurs de type standard (sans 'autre')
  public static readonly STANDARD_TYPES = ['voiture', 'camion', 'camionette'];

  constructor(private http: HttpClient) { }

  /**
   * Récupère la liste des véhicules
   */
  getVehicules(): Observable<Vehicule[]> {
    return this.http.get<Vehicule[]>(this.apiUrl);
  }

  /**
   * Récupère un véhicule par son ID
   */
  getVehicule(id: number): Observable<Vehicule> {
    return this.http.get<Vehicule>(`${this.apiUrl}/${id}`).pipe(
      // Transformation des données reçues pour gérer correctement le type
      map((vehicule: Vehicule) => this.transformVehiculeResponse(vehicule))
    );
  }

  /**
   * Crée un nouveau véhicule
   */
  createVehicule(vehicule: Vehicule): Observable<Vehicule> {
    const payload = this.prepareVehiculePayload(vehicule);
    return this.http.post<Vehicule>(this.apiUrl, payload);
  }

  /**
   * Met à jour un véhicule existant
   */
  updateVehicule(id: number, vehicule: Vehicule): Observable<Vehicule> {
    const payload = this.prepareVehiculePayload(vehicule);
    return this.http.put<Vehicule>(`${this.apiUrl}/${id}`, payload);
  }

  /**
   * Supprime un véhicule
   */
  deleteVehicule(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Prépare le payload avant envoi au serveur
   */
  private prepareVehiculePayload(vehicule: Vehicule): any {
    const payload = {...vehicule};
    
    // Si le type n'est pas standard, on utilise 'autre' et on met la valeur dans custom_type
    if (!VehiculeService.STANDARD_TYPES.includes(payload.type)) {
      payload.autre_type = payload.type;
      payload.type = 'autre';
    } else {
      payload.autre_type = '';
    }
    
    return payload;
  }

  /**
   * Transforme la réponse du serveur pour gérer correctement le type
   */
  private transformVehiculeResponse(vehicule: Vehicule): Vehicule {
    // Si le type est 'autre', on utilise la valeur de custom_type
    if (vehicule.type === 'autre' && vehicule.autre_type) {
      return {
        ...vehicule,
        type: vehicule.autre_type
      };
    }
    return vehicule;
  }

  /**
   * Vérifie si un type donné est un type standard
   */
  public isStandardType(type: string): boolean {
    return VehiculeService.STANDARD_TYPES.includes(type);
  }

  /**
   * Récupère le libellé d'un type
   */
  public getTypeLabel(typeValue: string): string {
    const type = VehiculeService.VEHICLE_TYPES.find(t => t.value === typeValue);
    return type ? type.label : 'Type inconnu';
  }
}