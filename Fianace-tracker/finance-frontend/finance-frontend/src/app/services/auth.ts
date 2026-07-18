import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post(
      this.api + '/register',
      data,
      { responseType: 'text' }
    );
  }

  login(data: any) {
    return this.http.post(
      this.api + '/login',
      data,
      { responseType: 'text' }
    );
  }
  getUser(email: string) {
  return this.http.get<any>(this.api + '/user/' + email);
}

}