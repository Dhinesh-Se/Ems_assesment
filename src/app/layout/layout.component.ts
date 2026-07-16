import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  collapsed = signal(false);
  title = signal('Dashboard');
  menu = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'groups', label: 'Employees', route: '/employees' },
    { icon: 'person_add', label: 'Add Employee', route: '/employees/add' },
    { icon: 'badge', label: 'Employee Details', route: '/employees/details' },
    { icon: 'work', label: 'Projects', route: '/projects' },
    { icon: 'bar_chart', label: 'Reports', route: '/reports' },
    { icon: 'manage_accounts', label: 'Users', route: '/users' },
    { icon: 'settings', label: 'Settings', route: '/settings' }
  ];

  constructor(private readonly router: Router) {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => this.updateTitle());
    this.updateTitle();
  }

  toggleSidebar(): void {
    this.collapsed.update((value) => !value);
  }

  private updateTitle(): void {
    const current = [...this.menu]
      .sort((a, b) => b.route.length - a.route.length)
      .find((item) => this.router.url === item.route || this.router.url.startsWith(`${item.route}/`));
    this.title.set(current?.label ?? 'Dashboard');
  }
}
