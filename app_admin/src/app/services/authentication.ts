import { User } from '../models/user';
import { Inject, Injectable } from '@angular/core';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.js';
import { BROWSER_STORAGE } from '../storage';

@Injectable({
  providedIn: 'root'
})

export class Authentication {
    authResponse: AuthResponse | undefined;
    // Setup our storage and service access
    constructor(@Inject(BROWSER_STORAGE) private storage: Storage, private tripDataService: TripDataService) {}

    // Get our token from our Storage provider
    // NOTE: For this application we have decided that we will name the key for our token 'travlr-token'
    public GetToken(): string {
        let out: any;
        out = this.storage.getItem('travlr-token');

        // Make sure we return a string even if we don't have a token
        if (!out) {
            return '';
        }
        return out;
    }

    // Save our token to our Storage provider
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
    }

    // Logout of our application and remove the JWT from Storage
    public logout(): void {
        this.storage.removeItem('travlr-token');
    }

    // Boolean to determin if we are logged in and the token is still valid. Even if we have a token
    // we will still have to reauthenticate if the token has expired
    public isLoggedIn(): boolean {
        const token: string = this.GetToken();
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp > Date.now() / 1000;
        }
        else {
            return false;
        }
    }

    // Retrieve the current user. This function should only be called after the calling method has
    // checked to make sure that the user isLoggedIn.
    public getCurrentUser(): User {
        const token: string = this.GetToken();
        const { email, name } = JSON.parse(atob(token.split('.')[1]));
        return { email, name } as User;
    }

    // Login method that leverages the login method in tripDataService. Because that method is an observable, 
    // we subscribe to the result and only process when the Observable condition is satisfied.
    public login(user: User, password: string): void {
        this.tripDataService.login(user, password).subscribe({
            next: (value: any) => {
                if (value) {
                    this.authResponse = value as AuthResponse;
                    this.saveToken(this.authResponse.token);
                }
            },
            error: (error: any) => {
                console.log("Error logging in: ", error);
            }
        })
    }

    // Register method that leverages the register method in tripDataService. Because that method is an observable, 
    // we subscribe to the result and only process when the Observable condition is satisfied.
    public register(user: User, password: string): void {
        this.tripDataService.register(user, password).subscribe({
            next: (value: any) => {
                if (value) {
                    this.authResponse = value as AuthResponse;
                    this.saveToken(this.authResponse.token);
                }
            },
            error: (error: any) => {
                console.log("Error registering: ", error);
            }
        })
    }
}
