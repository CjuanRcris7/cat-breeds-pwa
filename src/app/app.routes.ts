import { Routes } from '@angular/router';
import { BreedListComponent } from './components/breed-list/breed-list.component';
import { BreedDetailComponent } from './components/breed-detail/breed-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: 'breeds', pathMatch: 'full' },
  { path: 'breeds', component: BreedListComponent },
  { path: 'breeds/:id', component: BreedDetailComponent },
];
