import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
} from '@ionic/angular/standalone';
import { ReactiveFormsModule } from '@angular/forms';
import { Employees } from 'src/app/services/employees.service';
import {
  IonItem,
  IonInput,
  IonButtons,
  IonBackButton,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.page.html',
  styleUrls: ['./add-employee.page.scss'],
  standalone: true,
  imports: [
    IonTitle,
    IonToolbar,
    IonHeader,
    IonContent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonContent,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonBackButton,
    IonButtons,
  ],
})
export class AddEmployeePage {
  constructor(
    private employeeService: Employees,
    private router: Router,
    private fb: FormBuilder,
  ) {}

  employeeForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ ]+$/)]],
    position: ['', [Validators.required]],
    department: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    vacationRemaning: [22, [Validators.required]],
    avatar: ['https://i.pravatar.cc/150?u=15'],
    dateofAdmission: [new Date().toISOString()],
    address: ['', [Validators.required]],
    dateOfBirth: ['', [Validators.required]],
    totalVacationPerYear: [25],
  });

  submitForm() {
    if (this.employeeForm.valid) {
      const newEmp = {
        ...this.employeeForm.value,
        id: Math.floor(Math.random() * 1000) + 100,
        dateofAdmission: new Date(this.employeeForm.value.dateofAdmission),
      };

      this.employeeService.addEmployee(newEmp);
      this.router.navigate(['/menu/employees']);
    }
  }
}
