import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { EmployeeFormComponent } from './pages/employee-form/employee-form.component';
import { EmployeeDetailsComponent } from './pages/employee-details/employee-details.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { UsersComponent } from './pages/users/users.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard' },
      { path: 'employees', component: EmployeesComponent, title: 'Employees' },
      { path: 'employees/add', component: EmployeeFormComponent, title: 'Add Employee' },
      { path: 'employees/details', component: EmployeeDetailsComponent, title: 'Employee Details' },
      { path: 'projects', component: ProjectsComponent, title: 'Projects' },
      { path: 'reports', component: ReportsComponent, title: 'Reports' },
      { path: 'users', component: UsersComponent, title: 'Users' },
      { path: 'settings', component: SettingsComponent, title: 'Settings' }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
