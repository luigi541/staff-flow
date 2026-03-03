import { Component, input, OnInit } from '@angular/core';
import { IonIcon, IonBadge } from '@ionic/angular/standalone';
import { Vacations } from 'src/app/services/vacations.service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-request-history',
  templateUrl: './request-history.component.html',
  styleUrls: ['./request-history.component.scss'],
  imports: [IonBadge, IonIcon, DatePipe, CommonModule],
})
export class RequestHistoryComponent {
  employeeId = input.required<number>();
  history = this.vacationService.getRequestsByEmployee(this.employeeId);

  constructor(private vacationService: Vacations) {}

  getStatusColor(status: string) {
    const colors: any = {
      approved: 'success',
      pending: 'warning',
      rejected: 'danger',
    };
    return colors[status] || 'medium';
  }
}
