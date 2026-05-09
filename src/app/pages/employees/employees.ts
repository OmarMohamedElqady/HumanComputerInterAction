import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HrService } from '../../services/hr';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.html',
  styleUrls: ['./employees.css']
})
export class EmployeesComponent implements OnInit {

  employees: any[] = [];

  constructor(private hrService: HrService) {}

ngOnInit(): void {
  this.hrService.getEmployees().subscribe({
    next: (data: any[]) => {
      console.log("✅ Employees loaded:", data.length, "records");
      this.employees = data;
    },
    error: (err) => {
      console.error("❌ Error fetching employees:", err);
      if (err.status === 0) {
        console.error("CORS or Server not running");
      }
    }
  });
}

}