import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Employee} from './employee';

@Injectable({
  providedIn: 'root'
})
export class AppService {

  // Server url
  private apiServerUrl = 'http://localhost:8080';

  // HttpClient to make requests
  constructor(private http: HttpClient) { }

  // Service mirroring of the backend
  // Employee object defined and mirrored from backend
  public getEmployees(): Observable<Employee[]> {
    // Placeholder for the server url, followed by mapping
    return this.http.get<Employee[]>(`${this.apiServerUrl}/employee/all`);
  }

  public addEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiServerUrl}/employee/add`, employee);
  }

  public updateEmployee(employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiServerUrl}/employee/update`, employee);
  }

  // Just like the backend, deleting returns no data so void is being passed in
  // Tracking the to be deleted employee by its id in the pathing
  public deleteEmployee(employeeId: number | undefined): Observable<void> {
    return this.http.delete<void>(`${this.apiServerUrl}/employee/delete/${employeeId}`);
  }

}
