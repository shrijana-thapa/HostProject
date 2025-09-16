import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { DashboardModule, LIBRARY_ENV } from 'event-management-library';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { environment } from './environments/environment';

@NgModule({
  declarations: [App, DashboardComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DashboardModule,
    RouterModule,
    MatTableModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: LIBRARY_ENV, useValue: { apiUrl: environment.apiUrl } },
  ],
  bootstrap: [App],
})
export class AppModule {}
