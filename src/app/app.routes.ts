import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'tabs/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadChildren: () =>
      import('./tabs/tabs.routes').then((m) => m.tabsRoutes),
  },
  {
    path: 'assessment/:id',
    loadComponent: () =>
      import('./pages/assessment-questions/assessment-questions.page').then(
        (m) => m.AssessmentQuestionsPage
      ),
  },
  // Legacy redirects
  { path: 'dashboard', redirectTo: 'tabs/dashboard', pathMatch: 'full' },
  { path: 'assessment', redirectTo: 'tabs/assessment', pathMatch: 'full' },
  { path: 'resources', redirectTo: 'tabs/resources', pathMatch: 'full' },
  { path: 'incident-log', redirectTo: 'tabs/incident-log', pathMatch: 'full' },
  { path: 'profile', redirectTo: 'tabs/profile', pathMatch: 'full' },
];
