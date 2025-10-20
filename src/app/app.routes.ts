import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'signin',
  },
  {
    path: '',
    loadComponent: () =>
      import('./features/auth/layout/auth-layout.component').then((c) => c.AuthLayoutComponent),
    loadChildren: () => import('./features/auth/auth.routes').then((c) => c.AUTH_ROUTES),
  },
];
