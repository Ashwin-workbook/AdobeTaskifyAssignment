import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Task {
    base = 'https://localhost:7091/api/Tasks';

  constructor(private http: HttpClient) {}

  list(status?: string | null, priority?: string | null): Observable<any[]> {
    let params = new HttpParams();
    if (status) {params = params.set('status', status)} else {params = params.set('status', 'All Statuses')};
    if (priority) {params = params.set('priority', priority)} else {params = params.set('priority', 'All Priorities')};

    const token = localStorage.getItem('taskify_token'); // or your auth service
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return this.http.get<any[]>(this.base, { params, headers });
  }

  get(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  create(data: any): Observable<any> {
    return this.http.post(this.base, data);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put(`${this.base}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }

}
