import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'welcome',
    loadComponent: () => import('./features/onboarding/welcome/welcome.page').then((m) => m.WelcomePage),
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'auth/select-role',
    loadComponent: () => import('./features/auth/select-role/select-role.page').then((m) => m.SelectRolePage),
  },
  {
    path: 'tourist/home',
    loadComponent: () => import('./features/tourist/home/tourist-home.page').then((m) => m.TouristHomePage),
  },
  {
    path: 'tourist/filters',
    loadComponent: () => import('./features/tourist/filters/filters.page').then((m) => m.FiltersPage),
  },
  {
    path: 'tourist/guides/:id',
    loadComponent: () => import('./features/tourist/guide-detail/guide-detail.page').then((m) => m.GuideDetailPage),
  },
  {
    path: 'tourist/request/:id',
    loadComponent: () => import('./features/tourist/request-service/request-service.page').then((m) => m.RequestServicePage),
  },
  {
    path: 'map',
    loadComponent: () => import('./features/map/map.page').then((m) => m.MapPage),
  },
  {
    path: 'service/active',
    loadComponent: () => import('./features/services/active-service/active-service.page').then((m) => m.ActiveServicePage),
  },
  {
    path: 'history',
    loadComponent: () => import('./features/history/history.page').then((m) => m.HistoryPage),
  },
  {
    path: 'profile',
    loadComponent: () => import('./features/profile/profile.page').then((m) => m.ProfilePage),
  },
  {
    path: 'guide/home',
    loadComponent: () => import('./features/guide/home/guide-home.page').then((m) => m.GuideHomePage),
  },
  {
    path: 'guide/requests',
    loadComponent: () => import('./features/guide/requests/guide-requests.page').then((m) => m.GuideRequestsPage),
  },
  {
    path: 'guide/availability',
    loadComponent: () => import('./features/guide/availability/guide-availability.page').then((m) => m.GuideAvailabilityPage),
  },
  {
    path: 'guide/documents',
    loadComponent: () => import('./features/guide/documents/guide-documents.page').then((m) => m.GuideDocumentsPage),
  },
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin-dashboard.page').then((m) => m.AdminDashboardPage),
  },
  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full',
  },
];
