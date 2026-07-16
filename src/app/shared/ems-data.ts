export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: 'Active' | 'Inactive' | 'Pending';
  phone: string;
  address: string;
  salary: string;
  joined: string;
  performance: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  start: string;
  end: string;
  status: 'In Progress' | 'Completed' | 'Pending';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  login: string;
}

export const stats = [
  { label: 'Total Employees', value: 245, icon: 'groups', trend: '+12%', color: 'primary' },
  { label: 'Active Projects', value: 32, icon: 'fact_check', trend: '+8%', color: 'success' },
  { label: 'Pending Tasks', value: 128, icon: 'pending_actions', trend: '-4%', color: 'warning' },
  { label: 'Performance', value: '75%', icon: 'trending_up', trend: '+5%', color: 'info' }
];

export const employees: Employee[] = [
  { id: 'EMP001', name: 'John Doe', email: 'john.doe@ems.com', department: 'Development', designation: 'Sr. Developer', status: 'Active', phone: '+1 987 654 3210', address: '12 Market Street, New York', salary: '$8,500', joined: '05 Jan 2024', performance: 85 },
  { id: 'EMP002', name: 'Jane Smith', email: 'jane.smith@ems.com', department: 'Design', designation: 'UI Designer', status: 'Active', phone: '+1 987 654 3211', address: '42 Lake View, Boston', salary: '$7,200', joined: '18 Mar 2024', performance: 91 },
  { id: 'EMP003', name: 'Mike Brown', email: 'mike.brown@ems.com', department: 'QA', designation: 'Test Engineer', status: 'Inactive', phone: '+1 987 654 3212', address: '89 Pine Avenue, Austin', salary: '$6,800', joined: '22 May 2025', performance: 68 },
  { id: 'EMP004', name: 'Emily Davis', email: 'emily.davis@ems.com', department: 'HR', designation: 'HR Executive', status: 'Active', phone: '+1 987 654 3213', address: '7 Corporate Road, Chicago', salary: '$6,300', joined: '14 Aug 2025', performance: 79 },
  { id: 'EMP005', name: 'Chris Wilson', email: 'chris.wilson@ems.com', department: 'Marketing', designation: 'Lead Analyst', status: 'Pending', phone: '+1 987 654 3214', address: '31 Sunset Blvd, Denver', salary: '$7,750', joined: '02 Jul 2026', performance: 74 }
];

export const projects: Project[] = [
  { id: 'PRO1', name: 'Website Redesign', client: 'ABC Corp', start: '01 Jul 2026', end: '30 Jul 2026', status: 'In Progress' },
  { id: 'PRO2', name: 'Mobile App', client: 'XYZ Inc', start: '10 Jun 2026', end: '15 Aug 2026', status: 'In Progress' },
  { id: 'PRO3', name: 'CRM System', client: 'Delta Tech', start: '18 May 2026', end: '22 Jun 2026', status: 'Completed' },
  { id: 'PRO4', name: 'Inventory Dashboard', client: 'Retail Ltd', start: '01 Aug 2026', end: '01 Oct 2026', status: 'Pending' }
];

export const users: User[] = [
  { id: 'USR001', name: 'Admin User', email: 'admin@ems.com', role: 'Admin', status: 'Active', login: 'Today' },
  { id: 'USR002', name: 'John Doe', email: 'john@ems.com', role: 'Manager', status: 'Active', login: '15 Jul 2026' },
  { id: 'USR003', name: 'Jane Smith', email: 'jane@ems.com', role: 'User', status: 'Active', login: '14 Jul 2026' },
  { id: 'USR004', name: 'Robert Green', email: 'robert@ems.com', role: 'User', status: 'Inactive', login: '10 Jul 2026' }
];

export const departments = [
  { name: 'Development', value: 42 },
  { name: 'Design', value: 18 },
  { name: 'QA', value: 16 },
  { name: 'HR', value: 10 },
  { name: 'Marketing', value: 14 }
];
