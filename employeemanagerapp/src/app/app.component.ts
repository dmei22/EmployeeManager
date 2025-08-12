import {ChangeDetectorRef, Component, OnInit, signal} from '@angular/core';
import {Employee} from './employee';
import {AppService} from './app.service';
import {HttpErrorResponse} from '@angular/common/http';
import {catchError, of, tap} from 'rxjs';
import {FormsModule, NgForm} from "@angular/forms";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    FormsModule
  ],
  styleUrl: './app.css'
})
export class AppComponent implements OnInit{
  // public employees: Employee[]; this is declared, but not initialized
  public employees: Employee[] = [];
  public editEmployee: Employee | null | undefined
  public deleteEmployee: Employee | null | undefined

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
          console.log('Fetched employees:', response); // Make sure new one is there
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

  public onAddEmployee(addForm: NgForm): void {
    // Closing modal by finding the close button and fire it
    document.getElementById('add-employee-form')!.click();

    this.employeeService.addEmployee(addForm.value)
        .pipe(
            tap((response: Employee) => {
              console.log('Added employee:', response);
              // Reset the form fields
              addForm.reset();
              this.getEmployees();
            }),
            catchError((error: any, caught) => {
              alert(error.message);
              addForm.reset();
              // Returns null observable to keep stream alive and valid
              return of(null);
            })
        )
        .subscribe();

  }

  public onEditEmployee(employee: Employee): void {
    document.getElementById('edit-employee-form')!.click();

    this.employeeService.updateEmployee(employee)
        .pipe(
            tap((response: Employee) => {
              console.log(response);
              this.getEmployees();
            }),
            catchError((error: any, caught) => {
              alert(error.message);
              return of(null);
            })
        )
        .subscribe();
  }

  public onDeleteEmployee(employeeId: number | undefined): void {
    document.getElementById('delete-employee-form')!.click();

    this.employeeService.deleteEmployee(employeeId)
        .pipe(
            tap((response: void) => {
              console.log(response);
              this.getEmployees();
            }),
            catchError((error: any, caught) => {
              alert(error.message);
              return of(null);
            })
        )
        .subscribe();
  }

  public searchEmployee(key: string): void {
    const results: Employee[] = [];
    this.getEmployees();

    for (const employee of this.employees) {
      if (employee.name.toLowerCase().indexOf(key.toLowerCase()) !== -1
      || employee.email.toLowerCase().indexOf(key.toLowerCase()) !== -1
      || employee.phone.toLowerCase().indexOf(key.toLowerCase()) !== -1
      || employee.jobTitle.toLowerCase().indexOf(key.toLowerCase()) !== -1) {
        results.push(employee);
      }
    }

    this.employees = results;
    if (results.length == 0 || !key) {
      this.getEmployees();
    }

  }

  // Modal toggle function, passing in specific object and command when called
  public onOpenModal(employee : Employee | null, mode : string): void {
    // Create container constant for the button
    const container = document.getElementById('main-container')!;

    // Create button and add appropriate attributes
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('data-toggle', 'modal');
    button.style.display = 'none';
    // Command defines the data-target which opens corresponding modal in html
    if (mode === 'add') {
      button.setAttribute('data-target', '#addEmployeeModal');
    }
    if (mode === 'edit') {
      this.editEmployee = employee;
      button.setAttribute('data-target', '#updateEmployeeModal');
    }
    if (mode === 'delete') {
      this.deleteEmployee = employee;
      button.setAttribute('data-target', '#deleteEmployeeModal');
    }

    // Add button to container since we loop through employees in the html
    // Specify it being fired
    container.appendChild(button);
    button.click();
  }

}

