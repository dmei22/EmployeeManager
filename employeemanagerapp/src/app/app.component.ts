import {Component, OnInit, signal} from '@angular/core';
import {Employee} from './employee';
import {AppService} from './app.service';
import {HttpErrorResponse} from '@angular/common/http';
import {catchError, of, tap} from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit{
  // public employees: Employee[]; this is declared, but not initialized
  employees: Employee[] = [];

  constructor(private employeeService: AppService) {}

  // On initialization
  ngOnInit() {
    this.getEmployees();
  }

  public getEmployees(): void {
    // Uses service to call the method which retrieves all employees
    this.employeeService.getEmployees()
      // Filter data where needed
      .pipe(
        // Processing data
        tap((response: Employee[]) => {
          // Set class attribute to retrieved data
          this.employees = response;
        }),
        // Error handling
        catchError((error: HttpErrorResponse) => {
          alert(error.message);
          return of([]); // Return a fallback value to keep the Observable chain alive
        })
      )
        // Explicitly tells method to start when called
      .subscribe(); // no arguments passed
  }

  public onOpenModal(employee : Employee | null, mode : string): void {
    const container = document.getElementById('main-container')!;

    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('data-toggle', 'modal');
    button.style.display = 'none';
    if (mode === 'add') {
      button.setAttribute('data-target', '#addEmployeeModal');
    }
    if (mode === 'edit') {
      button.setAttribute('data-target', '#updateEmployeeModal');
    }
    if (mode === 'delete') {
      button.setAttribute('data-target', '#deleteEmployeeModal');
    }

    container.appendChild(button);
    button.click();
  }

}

