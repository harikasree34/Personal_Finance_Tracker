import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private api = 'http://localhost:8081/api/transactions';

  constructor(private http: HttpClient) {}

  getTransactions() {
    return this.http.get<any[]>(this.api);
  }

  addTransaction(data: any) {
    return this.http.post(this.api, data);
  }

  updateTransaction(id: number, data: any) {
    return this.http.put(this.api + '/' + id, data);
  }

  deleteTransaction(id: number) {
    return this.http.delete(this.api + '/' + id);
  }

}