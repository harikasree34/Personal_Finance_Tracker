import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  api="http://localhost:8081/api/dashboard";

  constructor(private http:HttpClient){}

  getDashboard(){
    return this.http.get<any>(this.api);
  }

}