import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class DashboardComponent {

  stats = {
    totalEmployees: 1470,
    attritionRate: 16,
    avgIncome: 6500,
    highRisk: 237
  };

}