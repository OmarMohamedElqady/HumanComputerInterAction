import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://127.0.0.1:5000';

getEmployees() {
  return this.http.get('http://127.0.0.1:5000/employees');
}


  constructor(private http: HttpClient) {}

  predict(data: any) {
    return this.http.post(`${this.baseUrl}/predict`, data);
  }
}
