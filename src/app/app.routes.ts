import { Routes } from '@angular/router';
import { HomePage } from './features/home/pages/home-page/home-page';
import { TrainsPage } from './features/train/pages/trains-page/trains-page';
import { TrainPage } from './features/train/pages/train-page/train-page';
import { Login } from './features/auth/pages/login/login';
import { Register } from './features/auth/pages/register/register';
import { Verification } from './features/auth/pages/verification/verification';
import { ForgotPassword } from './features/auth/pages/forgot-password/forgot-password';
import { ProfilePage } from './features/profile/pages/profile-page/profile-page';
import { ProfileContent } from './features/profile/pages/profile-content/profile-content';
import { SettingsContent } from './features/profile/pages/settings-content/settings-content';
import { BookingsContent } from './features/profile/pages/bookings-content/bookings-content';
import { BookingContent } from './features/profile/pages/booking-content/booking-content';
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
    component: Login,
  },
  {
    path: 'auth/register',
    component: Register,
  },
  {
    path: 'auth/verification/:email',
    component: Verification,
  },
  {
    path: 'auth/forgot-password',
    component: ForgotPassword,
  },
  {
    path: 'profile',
    component: ProfilePage,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: ProfileContent,
      },
      {
        path: 'bookings',
        component: BookingsContent,
      },
      {
        path: 'bookings/:id',
        component: BookingContent,
      },
      {
        path: 'settings',
        component: SettingsContent,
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
