import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({ selector: 'app-settings', standalone: true, imports: [MatCardModule, MatSlideToggleModule], templateUrl: './settings.component.html' })
export class SettingsComponent {}
