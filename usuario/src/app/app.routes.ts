import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'listar', pathMatch: 'full' },
  { path: 'listar', loadComponent: () => import('./componentes/listar/listar').then(m => m.ListarComponent) },
  { path: 'crear', loadComponent: () => import('./componentes/crear/crear').then(m => m.CrearComponent) },
  { path: 'editar/:id', loadComponent: () => import('./componentes/editar/editar').then(m => m.Editar) }
];
