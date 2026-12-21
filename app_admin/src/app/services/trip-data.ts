import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';
import { Inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class TripDataService {

    constructor(private http: HttpClient, @Inject(BROWSER_STORAGE) private storage: Storage) { }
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

    login(user: User, password: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('login', user, password);
    }

    register(user: User, password: string): Observable<AuthResponse> {
        return this.handleAuthAPICall('register', user, password);
    }

    handleAuthAPICall(endpoint: string, user: User, password: string): Observable<AuthResponse> {
        let formData = {
            name: user.name,
            email: user.email,
            password: password
        };

        return this.http.post<AuthResponse>(this.url + '/' + endpoint, formData);
    }
}