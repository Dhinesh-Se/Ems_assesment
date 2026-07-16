import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';

interface Employee { id: string; name: string; email: string; department: string; designation: string; status: 'Active' | 'Inactive' | 'Pending'; phone: string; }
interface Project { id: string; name: string; client: string; start: string; end: string; status: 'In Progress' | 'Completed' | 'Pending'; }
interface User { id: string; name: string; email: string; role: string; status: 'Active' | 'Inactive'; login: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSelectModule, MatTableModule, MatTabsModule, MatProgressBarModule, MatChipsModule, MatMenuModule, MatCardModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  collapsed = signal(false);
  activePage = signal('Dashboard');
  employeeColumns = ['id', 'name', 'email', 'department', 'designation', 'status', 'action'];
  projectColumns = ['id', 'name', 'client', 'start', 'end', 'status', 'action'];
  userColumns = ['id', 'name', 'email', 'role', 'status', 'login', 'action'];

  menu = [
    { icon: 'dashboard', label: 'Dashboard' }, { icon: 'groups', label: 'Employees' }, { icon: 'person_add', label: 'Add Employee' },
    { icon: 'work', label: 'Projects' }, { icon: 'bar_chart', label: 'Reports' }, { icon: 'manage_accounts', label: 'Users' }, { icon: 'settings', label: 'Settings' }
  ];

  stats = [
    { label: 'Total Employees', value: 245, icon: 'groups', trend: '+12%', color: 'primary' },
    { label: 'Active Projects', value: 32, icon: 'fact_check', trend: '+8%', color: 'success' },
    { label: 'Pending Tasks', value: 128, icon: 'pending_actions', trend: '-4%', color: 'warning' },
    { label: 'Performance', value: '75%', icon: 'trending_up', trend: '+5%', color: 'info' }
  ];

  employees: Employee[] = [
    { id: 'EMP001', name: 'John Doe', email: 'john.doe@ems.com', department: 'Development', designation: 'Sr. Developer', status: 'Active', phone: '+1 987 654 3210' },
    { id: 'EMP002', name: 'Jane Smith', email: 'jane.smith@ems.com', department: 'Design', designation: 'UI Designer', status: 'Active', phone: '+1 987 654 3211' },
    { id: 'EMP003', name: 'Mike Brown', email: 'mike.brown@ems.com', department: 'QA', designation: 'Test Engineer', status: 'Inactive', phone: '+1 987 654 3212' },
    { id: 'EMP004', name: 'Emily Davis', email: 'emily.davis@ems.com', department: 'HR', designation: 'HR Executive', status: 'Active', phone: '+1 987 654 3213' },
    { id: 'EMP005', name: 'Chris Wilson', email: 'chris.wilson@ems.com', department: 'Marketing', designation: 'Lead Analyst', status: 'Pending', phone: '+1 987 654 3214' }
  ];
  projects: Project[] = [
    { id: 'PRO1', name: 'Website Redesign', client: 'ABC Corp', start: '01 Jul 2026', end: '30 Jul 2026', status: 'In Progress' },
    { id: 'PRO2', name: 'Mobile App', client: 'XYZ Inc', start: '10 Jun 2026', end: '15 Aug 2026', status: 'In Progress' },
    { id: 'PRO3', name: 'CRM System', client: 'Delta Tech', start: '18 May 2026', end: '22 Jun 2026', status: 'Completed' },
    { id: 'PRO4', name: 'Inventory Dashboard', client: 'Retail Ltd', start: '01 Aug 2026', end: '01 Oct 2026', status: 'Pending' }
  ];
  users: User[] = [
    { id: 'USR001', name: 'Admin User', email: 'admin@ems.com', role: 'Admin', status: 'Active', login: 'Today' },
    { id: 'USR002', name: 'John Doe', email: 'john@ems.com', role: 'Manager', status: 'Active', login: '15 Jul 2026' },
    { id: 'USR003', name: 'Jane Smith', email: 'jane@ems.com', role: 'User', status: 'Active', login: '14 Jul 2026' },
    { id: 'USR004', name: 'Robert Green', email: 'robert@ems.com', role: 'User', status: 'Inactive', login: '10 Jul 2026' }
  ];

  selectedEmployee = this.employees[0];
  departments = [{ name: 'Development', value: 42 }, { name: 'Design', value: 18 }, { name: 'QA', value: 16 }, { name: 'HR', value: 10 }, { name: 'Marketing', value: 14 }];
  pageTitle = computed(() => this.activePage());
  toggleSidebar(): void { this.collapsed.update((value) => !value); }
  setPage(label: string): void { this.activePage.set(label); }
}
