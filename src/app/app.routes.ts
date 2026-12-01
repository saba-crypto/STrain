import { Routes } from '@angular/router';
import { HomePage } from './features/home/pages/home-page/home-page';
import { TrainsPage } from './features/train/pages/trains-page/trains-page';
import { TrainPage } from './features/train/pages/train-page/train-page';
import { BookingPage } from './features/booking/pages/booking-page/booking-page';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'trains',
    component: TrainsPage,
  },
  {
    path: 'book',
    component: BookingPage,
  },
  {
    path: 'trains/:id',
    component: TrainPage,
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/pages/register/register').then((m) => m.Register),
  },
  {
    path: 'auth/verification/:email',
    loadComponent: () =>
      import('./features/auth/pages/verification/verification').then((m) => m.Verification),
  },
  {
    path: 'auth/forgot-password',
    loadComponent: () =>
      import('./features/auth/pages/forgot-password/forgot-password').then((m) => m.ForgotPassword),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/pages/profile-page/profile-page').then((m) => m.ProfilePage),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/profile/pages/profile-content/profile-content').then(
            (m) => m.ProfileContent,
          ),
      },
      {
        path: 'bookings',
        loadComponent: () =>
          import('./features/profile/pages/bookings-content/bookings-content').then(
            (m) => m.BookingsContent,
          ),
      },
      {
        path: 'bookings/:id',
        loadComponent: () =>
          import('./features/profile/pages/booking-content/booking-content').then(
            (m) => m.BookingContent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/profile/pages/settings-content/settings-content').then(
            (m) => m.SettingsContent,
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/pages/not-found-page/not-found-page').then(
        (m) => m.NotFoundPage,
      ),
  },
];
