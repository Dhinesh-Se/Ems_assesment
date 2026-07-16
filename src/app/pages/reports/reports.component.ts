import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { departments, stats } from '../../shared/ems-data';

@Component({ selector: 'app-reports', standalone: true, imports: [CommonModule, MatCardModule], templateUrl: './reports.component.html' })
export class ReportsComponent { stats = stats; departments = departments; }
