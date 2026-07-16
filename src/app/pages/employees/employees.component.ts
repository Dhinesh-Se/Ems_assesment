import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { employees } from '../../shared/ems-data';

@Component({ selector: 'app-employees', standalone: true, imports: [MatButtonModule, MatCardModule, MatIconModule, MatTableModule], templateUrl: './employees.component.html' })
export class EmployeesComponent { employees = employees; columns = ['id', 'name', 'email', 'department', 'designation', 'status', 'action']; }
