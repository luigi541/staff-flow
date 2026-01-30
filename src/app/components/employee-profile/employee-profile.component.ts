import { Component, input, computed } from '@angular/core';
import { Employee } from 'src/app/interfaces/employee.model';
import {
  IonContent,
  IonAvatar,
  IonText,
  IonIcon,
  IonLabel,
  IonItem,
  IonList,
  IonNote,
  IonBadge,
} from '@ionic/angular/standalone';
import {
  mailOutline,
  briefcaseOutline,
  businessOutline,
  calendarOutline,
} from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-employee-profile',
  standalone: true,
  imports: [
    IonContent,
    IonAvatar,
    IonText,
    IonIcon,
    IonLabel,
    IonItem,
    IonList,

    IonBadge,
  ],
  templateUrl: './employee-profile.component.html',
})
export class EmployeeProfileComponent {
  employee = input.required<Employee>();

  constructor() {
    addIcons({
      mailOutline,
      briefcaseOutline,
      businessOutline,
      calendarOutline,
    });
  }

  vacationColor = computed(() => {
    const days = this.employee().vacationRemaning;
    if (days > 15) return 'success';
    if (days > 5) return 'warning';
    return 'danger';
  });
}
