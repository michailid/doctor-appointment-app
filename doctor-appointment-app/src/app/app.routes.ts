import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewAppointment } from './pages/new-appointment/new-appointment';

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
    path: 'new-appointment',
    component: NewAppointment,
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
];
