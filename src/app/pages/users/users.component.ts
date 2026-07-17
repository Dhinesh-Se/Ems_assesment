import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { users } from '../../shared/ems-data';

@Component({ selector: 'app-users', standalone: true, imports: [MatButtonModule, MatCardModule, MatIconModule, MatTableModule], templateUrl: './users.component.html' })
export class UsersComponent { users = users; columns = ['id', 'name', 'email', 'role', 'status', 'login', 'action']; }
