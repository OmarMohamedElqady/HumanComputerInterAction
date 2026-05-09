import { Component } from '@angular/core';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prediction',
  templateUrl: './prediction.html',
  styleUrls: ['./prediction.css'],
  imports:[FormsModule]
})
export class PredictionComponent {

  formData: any = {
    Age: 30,
    OverTime: 'Yes',
    JobRole: 'Sales Executive',
    MonthlyIncome: 5000
  };

  result: any;

  constructor(private api: ApiService) {}

  predict() {
    this.api.predict(this.formData).subscribe(res => {
      this.result = res;
    });
  }
}