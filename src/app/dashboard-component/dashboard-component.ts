import { Component, OnInit } from '@angular/core';
import { DashboardEvent, UserService } from 'event-management-library';
import { EventService } from '../services/event-service';

@Component({
  selector: 'app-dashboard-component',
  standalone: false,
  template: `<lib-dashboard [events]="myEvents"></lib-dashboard>`,
})
export class DashboardComponent implements OnInit {
  constructor(
    private eventService: UserService,
    private eventserviceofhost: EventService
  ) {}
  myEvents: DashboardEvent[] = [];

  ngOnInit(): void {
    // this.eventService.getEvents().subscribe((data) => {
    //   this.myEvents = data;
    // });
    this.eventserviceofhost.getEvents().subscribe((data) => {
      this.myEvents = data;
    });
  }
}
