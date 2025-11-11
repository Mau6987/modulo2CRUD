import { Routes } from '@angular/router';

export const biciRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/bici-list/bici-list').then(m => m.default),
  },
  {
    path: 'create-bici',
    loadComponent: () =>
      import('./components/bici-create/bici-create').then(m => m.default),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./components/bici-by-id/bici-by-id').then(m => m.default),
  },
  { path: '**', redirectTo: '' },
];

export default biciRoutes;