import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'page1', loadComponent: () => import('./features/page1') },
  { path: 'page2', loadComponent: () => import('./features/page2') },
  { path: 'page3', loadComponent: () => import('./features/page3') },
  { path: 'page4', loadComponent: () => import('./features/page4') },
  { path: 'page5', loadComponent: () => import('./features/page5') },
  { path: 'users', loadComponent: () => import('./features/users') },
  { path: 'user/:id', loadComponent: () => import('./features/user') },
  { path: '', redirectTo: 'page1', pathMatch: 'full' },
];
