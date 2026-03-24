import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin-guard';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'libros',
    loadComponent: () =>
      import('./pages/book-list/book-list').then((m) => m.BookList),
  },
  {
    path: 'libros/:id',
    loadComponent: () =>
      import('./pages/book-detail/book-detail').then((m) => m.BookDetail),
  },
  {
    path: 'agregar',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/add-book/add-book').then((m) => m.AddBook),
  },
  {
    path: 'estadisticas',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./pages/stats/stats').then((m) => m.Stats),
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'inicio',
  },
];
