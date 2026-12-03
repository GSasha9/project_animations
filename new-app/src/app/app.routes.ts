import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'animations/:slug',
    loadComponent: () =>
      import('./pages/animation-details/animation-details').then(
        (module) => module.AnimationDetailsComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];
