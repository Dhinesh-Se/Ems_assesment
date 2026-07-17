import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { projects } from '../../shared/ems-data';

@Component({ selector: 'app-projects', standalone: true, imports: [MatButtonModule, MatCardModule, MatIconModule, MatTableModule], templateUrl: './projects.component.html' })
export class ProjectsComponent { projects = projects; columns = ['id', 'name', 'client', 'start', 'end', 'status', 'action']; }
