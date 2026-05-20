import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
  { path: 'nosotros', loadComponent: () => import('./pages/nosotros/nosotros').then(m => m.Nosotros) },
  { path: 'contactenos', loadComponent: () => import('./pages/contactenos/contactenos').then(m => m.Contactenos) },
  { path: 'transporte', loadComponent: () => import('./pages/transporte/transporte').then(m => m.Transporte) },
  { path: 'gestion-procesos', loadComponent: () => import('./pages/gestion-procesos/gestion-procesos').then(m => m.GestionProcesos) },
  { path: '**', redirectTo: '' },
];
