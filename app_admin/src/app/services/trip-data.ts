import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TripDataService {

    constructor(private http: HttpClient) { }
    url = 'http://localhost:3000/api/trips';

    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url);
    }

    addTrip(trip: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.url, trip);
    }

    getTrip(code: string): Observable<Trip> {
        return this.http.get<Trip>(`${this.url}/${code}`);
    }

    updateTrip(trip: Trip): Observable<Trip> {
        return this.http.put<Trip>(`${this.url}/${trip.code}`, trip);
    }
}