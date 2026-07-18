import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {

  private api = 'http://localhost:8081/api/budgets';

  constructor(private http: HttpClient) {}

  getBudgets(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

  addBudget(budget: any): Observable<any> {
    return this.http.post(this.api, budget);
  }

  updateBudget(id: number, budget: any): Observable<any> {
    return this.http.put(this.api + '/' + id, budget);
  }

  deleteBudget(id: number): Observable<any> {
    return this.http.delete(this.api + '/' + id);
  }

}