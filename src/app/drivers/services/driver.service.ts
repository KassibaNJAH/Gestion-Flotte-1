import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Driver } from 'src/app/drivers/models/driver.model';

@Injectable({
  providedIn: 'root'
})
export class DriverService {
  private apiUrl = `${environment.apiUrl}/drivers`;

  constructor(private http: HttpClient) { }

  /**
   * Récupère tous les conducteurs
   */
  getAllDrivers(): Observable<{success: boolean, data: Driver[]}> {
    return this.http.get<{success: boolean, data: Driver[]}>(this.apiUrl);
  }

  /**
   * Récupère un conducteur par son ID
   */
  getDriver(id: number | string): Observable<{success: boolean, data: Driver}> {
    return this.http.get<{success: boolean, data: Driver}>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crée un nouveau conducteur
   */
  createDriver(driverData: any): Observable<{success: boolean, data: Driver, message: string}> {
    return this.http.post<{success: boolean, data: Driver, message: string}>(this.apiUrl, driverData);
  }

  /**
   * Met à jour un conducteur existant
   */
  updateDriver(driverData: any): Observable<{success: boolean, data: Driver, message: string}> {
    return this.http.put<{success: boolean, data: Driver, message: string}>(
      `${this.apiUrl}/${driverData.id}`, 
      driverData
    );
  }

  /**
   * Supprime un conducteur
   */
  deleteDriver(id: number | string): Observable<{success: boolean, message: string}> {
    return this.http.delete<{success: boolean, message: string}>(`${this.apiUrl}/${id}`);
  }

  /**
   * Assigne un véhicule à un conducteur
   */
  assignVehicle(driverId: number | string, vehicleId: number | string): Observable<{success: boolean, message: string, data: Driver}> {
    return this.http.post<{success: boolean, message: string, data: Driver}>(
      `${this.apiUrl}/${driverId}/assign-vehicle`,
      { vehicule_id: vehicleId }
    );
  }

  /**
   * Met à jour le mot de passe du conducteur
   */
  updatePassword(driverId: number | string, newPassword: string): Observable<{message: string}> {
    return this.http.post<{message: string}>(
      `${this.apiUrl}/${driverId}/update-password`,
      { new_password: newPassword }
    );
  }
}