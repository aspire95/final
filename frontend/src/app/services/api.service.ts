import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    });
  }

  // Auth
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, credentials);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, data);
  }

  createAdmin(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/create-admin`, data);
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/auth/me`, { headers: this.getHeaders() });
  }

  // Slots
  getSlots(params?: any): Observable<any> {
    let query = '';
    if (params) {
      query = '?' + new URLSearchParams(params).toString();
    }
    return this.http.get(`${this.baseUrl}/slots${query}`);
  }

  getAdminSlots(params?: any): Observable<any> {
    let query = '';
    if (params) {
      query = '?' + new URLSearchParams(params).toString();
    }
    return this.http.get(`${this.baseUrl}/slots/admin/my-slots${query}`, { headers: this.getHeaders() });
  }

  getSlot(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/slots/${id}`);
  }

  createSlot(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/slots`, data, { headers: this.getHeaders() });
  }

  updateSlot(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/slots/${id}`, data, { headers: this.getHeaders() });
  }

  deleteSlot(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/slots/${id}`, { headers: this.getHeaders() });
  }

  getSlotApplications(slotId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/slots/${slotId}/applications`, { headers: this.getHeaders() });
  }

  // Applications
  submitApplication(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/applications`, data);
  }

  getApplications(params?: any): Observable<any> {
    let query = '';
    if (params) {
      query = '?' + new URLSearchParams(params).toString();
    }
    return this.http.get(`${this.baseUrl}/applications${query}`, { headers: this.getHeaders() });
  }

  getApplication(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/applications/${id}`, { headers: this.getHeaders() });
  }

  updateApplicationStatus(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/applications/${id}/status`, data, { headers: this.getHeaders() });
  }

  trackApplication(applicationId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/applications/track/${applicationId}`);
  }

  // Admin dashboard
  getDashboard(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/dashboard`, { headers: this.getHeaders() });
  }

  getAllAdminApplications(params?: any): Observable<any> {
    let query = '';
    if (params) query = '?' + new URLSearchParams(params).toString();
    return this.http.get(`${this.baseUrl}/admin/applications${query}`, { headers: this.getHeaders() });
  }
}
