import { Component, OnInit, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonMenuButton,
  IonInput,
} from '@ionic/angular/standalone';
import { Employees } from 'src/app/services/employees';
import { Employee } from 'src/app/interfaces/employee.model';
import { EmployeeTablesComponent } from 'src/app/components/employee-tables/employee-tables.component';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.page.html',
  styleUrls: ['./employees.page.scss'],
  standalone: true,
  imports: [
    IonInput,
    IonButton,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonMenuButton,
    IonContent,
    EmployeeTablesComponent,
  ],
})
export class EmployeesPage {
  employees: Signal<Employee[]>;
  searchInput: string = '';

  constructor(private employeeService: Employees) {
    this.employees = this.employeeService.filteredByName;
  }

  fieldChanged(e: string) {
    this.employeeService.setSearchName(e);
  }
}
