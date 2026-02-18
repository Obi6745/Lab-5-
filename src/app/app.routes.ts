import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'register', loadComponent: () => import('./components/register/register').then(m => m.Register) },
  { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login) }
];
