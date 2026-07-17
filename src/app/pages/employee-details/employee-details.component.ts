import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { employees } from '../../shared/ems-data';

@Component({ selector: 'app-employee-details', standalone: true, imports: [MatCardModule, MatProgressBarModule, MatTabsModule], templateUrl: './employee-details.component.html' })
export class EmployeeDetailsComponent { employee = employees[0]; }
