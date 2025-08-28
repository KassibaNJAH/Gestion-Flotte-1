import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CalculCoutService {
  private readonly apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

  // Récupère les filtres disponibles
  getFiltres(): Observable<any> {
    return this.http.get(`${this.apiUrl}/rapports/filtres`);
  }

  // Calcule le coût total selon les filtres
  calculerCoutTotal(filtres: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/rapports/entretiens`, filtres);
  }

  // Génère le PDF du rapport
  genererPDF(filtres: any): Observable<Blob> {
    return this.http.post(
        `${environment.apiUrl}/rapports/entretiens/pdf`, 
        filtres,
        {
            responseType: 'blob',
            headers: new HttpHeaders({
                'Content-Type': 'application/json'
            })
        }
    );
}
}