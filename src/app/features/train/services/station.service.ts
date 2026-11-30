import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environments';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { StationsResponse } from '../models/station.model';
@Injectable({
  providedIn: 'root',
})
export class StationService {
  private readonly http = inject(HttpClient);
  private baseUrl = environment.apiBaseUrl;

  public cachedStations$: Observable<StationsResponse> | null = null;

  getStations(): Observable<StationsResponse> {
    if (!this.cachedStations$) {
      this.cachedStations$ = this.http
        .get<StationsResponse>(`${this.baseUrl}/stations`)
        .pipe(shareReplay(1));
    }
    return this.cachedStations$;
  }

  getStationsFromById(id: number): Observable<StationsResponse> {
    return this.http.get<StationsResponse>(`${this.baseUrl}/stations/from/${id}`);
  }

  getStationsToById(id: number): Observable<StationsResponse> {
    return this.http.get<StationsResponse>(`${this.baseUrl}/stations/to/${id}`);
  }
}
