import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { Employees } from 'src/app/services/employees.service';
import { Employee } from 'src/app/interfaces/employee.model';
import { DatePipe } from '@angular/common';
import {
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonList,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  locationOutline,
  calendarOutline,
  timeOutline,
  peopleCircle,
} from 'ionicons/icons';
import { RequestHistoryComponent } from 'src/app/components/request-history/request-history.component';

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.page.html',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonCol,
    IonGrid,
    IonRow,
    RequestHistoryComponent,
  ],
})
export class EmployeeDetailsPage {
  id: string | null = null;
  employee = signal<Employee | undefined>(undefined);

  constructor(
    private route: ActivatedRoute,
    private employees: Employees,
  ) {
    addIcons({ calendarOutline, timeOutline, peopleCircle, locationOutline });
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      const list = this.employees.filteredByName();
      this.employee.set(list.find((e) => e.id === Number(this.id)));
    }
  }

  getSeniorityYears(admissionDate?: Date): number {
    if (!admissionDate) return 0;

    const today = new Date();
    let years = today.getFullYear() - admissionDate.getFullYear();
    const monthDiff = today.getMonth() - admissionDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < admissionDate.getDate())
    ) {
      years--;
    }

    return years;
  }
}
