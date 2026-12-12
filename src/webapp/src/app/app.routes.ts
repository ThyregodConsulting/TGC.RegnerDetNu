import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MissionComponent } from './mission/mission.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'mission', component: MissionComponent },
  { path: 'making-the-world-a-better-place', redirectTo: 'mission', pathMatch: 'full' },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent },
];
