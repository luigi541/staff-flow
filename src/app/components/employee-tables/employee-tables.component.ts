import { Component, ViewChild, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCol,
  IonRow,
  IonGrid,
  IonInput,
  IonItem,
  IonButton,
  IonToolbar,
  IonButtons,
  IonTitle,
  IonContent,
  IonModal,
  IonHeader,
} from '@ionic/angular/standalone';
import { Employee } from 'src/app/interfaces/employee.model';
import { OverlayEventDetail } from '@ionic/core/components';
import { EmployeeProfileComponent } from '../employee-profile/employee-profile.component';

@Component({
  selector: 'app-employee-tables',
  templateUrl: './employee-tables.component.html',
  styleUrls: ['./employee-tables.component.scss'],
  imports: [
    IonModal,
    IonCol,
    IonRow,
    IonGrid,
    FormsModule,
    EmployeeProfileComponent,
    IonContent,
  ],
})
export class EmployeeTablesComponent implements OnInit {
  employees = input.required<Employee[]>();
  selectedEmployee = signal<Employee | null>(null);

  constructor() {}

  isModalOpen = signal(false);

  openModal(emp: Employee) {
    this.selectedEmployee.set(emp);
    this.isModalOpen.set(true);
  }

  ngOnInit() {}
}
