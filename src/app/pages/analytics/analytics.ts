import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.html'
})
export class AnalyticsComponent implements AfterViewInit {

  ngAfterViewInit() {

    new Chart("chart", {
      type: 'bar',
      data: {
        labels: ['Stay', 'Leave'],
        datasets: [{
          label: 'Employees',
          data: [1233, 237],
          backgroundColor: ['#22c55e', '#ef4444']
        }]
      }
    });

  }
}
