import { Component, OnInit } from '@angular/core';
import { trips } from '../data/trips';
import { JsonPipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { TripCardComponent } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { Authentication } from '../services/authentication';

@Component({
  imports: [JsonPipe, CommonModule, TripCardComponent],
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html',
  providers: [TripDataService],
  standalone: true
})

export class TripListing implements OnInit {
  protected trips: Trip[] = [];
  protected message: string = '';

  constructor(private tripDataService: TripDataService, private router: Router, private cdr: ChangeDetectorRef, private authenticationService: Authentication) {
    console.log('trip-listing constructor');
  }

  ngOnInit() {
    this.getStuff();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  private getStuff(): void {
    this.tripDataService.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips = [...value];
          if(value.length > 0)
          {
          this.message = 'There are ' + value.length + ' trips available.';
          }
          else{
          this.message = 'There were no trips retireved from the database';
          }
          this.cdr.detectChanges();
          console.log(this.message);
        },
        error: (error: any) => {
          console.log('Error: ', error);
        }
    })
  } 

  public isLoggedIn() {
    return this.authenticationService.isLoggedIn();
  }
}