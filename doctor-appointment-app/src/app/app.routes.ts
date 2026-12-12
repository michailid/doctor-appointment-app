import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Employees } from './pages/employees/employees';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'employees',
    component: Employees,
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
];
