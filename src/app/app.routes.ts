import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { PredictionComponent } from './pages/prediction/prediction';
import { AnalyticsComponent } from './pages/analytics/analytics';
import { EmployeesComponent } from './pages/employees/employees';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'prediction', component: PredictionComponent },
  { path: 'analytics', component: AnalyticsComponent },
  { path: 'employees', component: EmployeesComponent }
];