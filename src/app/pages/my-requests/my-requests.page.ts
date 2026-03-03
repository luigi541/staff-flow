import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonMenuButton,
  IonButtons,
} from '@ionic/angular/standalone';
import { Employees } from 'src/app/services/employees.service';
import { RequestHistoryComponent } from 'src/app/components/request-history/request-history.component';
import { NewVacationRequestComponent } from 'src/app/components/new-vacation-request/new-vacation-request.component';

@Component({
  selector: 'app-my-requests',
  templateUrl: './my-requests.page.html',
  styleUrls: ['./my-requests.page.scss'],
  standalone: true,
  imports: [
    IonButtons,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonMenuButton,
    RequestHistoryComponent,
    NewVacationRequestComponent,
  ],
})
export class MyRequestsPage {
  employeeId = 1; // In a real app, you'd get this from the route or auth service
  empId = signal(this.employeeId);

  constructor(private employeeService: Employees) {
    this.employeeService.setSearchName('');
  }

  employee = computed(() =>
    this.employeeService.filteredByName().find((e) => e.id === this.employeeId),
  );
}
