import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login.component').then(m => m.LoginComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register.component').then(m => m.RegisterComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'slots',
    loadComponent: () => import('./pages/slots/slot-list.component').then(m => m.SlotListComponent)
  },
  {
    path: 'slots/:id/apply',
    loadComponent: () => import('./pages/application/apply.component').then(m => m.ApplyComponent)
  },
  {
    path: 'application/success',
    loadComponent: () => import('./pages/application/success.component').then(m => m.SuccessComponent)
  },
  {
    path: 'track',
    loadComponent: () => import('./pages/application/track.component').then(m => m.TrackComponent)
  },
  // Admin routes
  {
    path: 'admin',
    loadComponent: () => import('./components/layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/admin/dashboard.component').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'slots',
        loadComponent: () => import('./pages/admin/slots-manager.component').then(m => m.SlotsManagerComponent)
      },
      {
        path: 'slots/create',
        loadComponent: () => import('./pages/admin/create-slot.component').then(m => m.CreateSlotComponent)
      },
      {
        path: 'slots/:id/edit',
        loadComponent: () => import('./pages/admin/create-slot.component').then(m => m.CreateSlotComponent)
      },
      {
        path: 'slots/:id/applications',
        loadComponent: () => import('./pages/admin/slot-applications.component').then(m => m.SlotApplicationsComponent)
      },
      {
        path: 'applications',
        loadComponent: () => import('./pages/admin/all-applications.component').then(m => m.AllApplicationsComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
