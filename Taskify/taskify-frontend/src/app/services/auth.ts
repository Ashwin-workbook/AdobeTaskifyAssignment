import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';


interface LoginResponse {
  token: string;
  expires?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  private base = 'https://localhost:7091/api/Auth';
  private tokenKey = 'taskify_token';

  constructor(private http: HttpClient) {}

  register(payload: { userName: string; password: string }): Observable<any> {
    return this.http.post(`${this.base}/register`, payload);
  }

  login(payload: { userName: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/login`, payload).pipe(
      tap(res => {
        if (res && (res as any).token) {
          localStorage.setItem(this.tokenKey, (res as any).token);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

}
