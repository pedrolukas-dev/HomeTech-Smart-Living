import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
  { path: 'ambientes', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'ambientes' } },
  { path: 'iluminacao', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'iluminacao' } },
  { path: 'climatizacao', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'climatizacao' } },
  { path: 'cozinha', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'cozinha' } },
  { path: 'banheiro', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'banheiro' } },
  { path: 'cortinas', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'cortinas' } },
  { path: 'automacoes', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'automacoes' } },
  { path: 'historico', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'historico' } },
  { path: 'configuracoes', loadComponent: () => import('./pages/feature-page/feature-page.component').then((m) => m.FeaturePageComponent), data: { section: 'configuracoes' } },
  { path: '**', redirectTo: 'dashboard' }
];
