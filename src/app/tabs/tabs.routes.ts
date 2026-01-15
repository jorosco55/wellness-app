import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const tabsRoutes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('../pages/dashboard/dashboard.page').then((m) => m.DashboardPage),
      },
      {
        path: 'assessment',
        loadComponent: () =>
          import('../pages/assessment/assessment.page').then((m) => m.AssessmentPage),
      },
      {
        path: 'resources',
        loadComponent: () =>
          import('../pages/resources/resources.page').then((m) => m.ResourcesPage),
      },
      {
        path: 'incident-log',
        loadComponent: () =>
          import('../pages/incident-log/incident-log.page').then((m) => m.IncidentLogPage),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('../pages/profile/profile.page').then((m) => m.ProfilePage),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
];
