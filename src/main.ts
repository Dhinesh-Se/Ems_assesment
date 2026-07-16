import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';

const routes: Routes = [{ path: '**', component: AppComponent }];

bootstrapApplication(AppComponent, { providers: [provideAnimations(), provideRouter(routes)] }).catch((err) => console.error(err));
