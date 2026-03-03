import { Component, computed, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBadge, IonDatetime } from '@ionic/angular/standalone';
import { Employees } from 'src/app/services/employees.service';
import { VacationRequest } from 'src/app/interfaces/vacationRequest.mode';
import { Vacations } from 'src/app/services/vacations.service';
import { Employee } from 'src/app/interfaces/employee.model';
import { addIcons } from 'ionicons';
import { archiveOutline, calendarNumberSharp } from 'ionicons/icons';

@Component({
  selector: 'app-new-vacation-request',
  templateUrl: './new-vacation-request.component.html',
  styleUrls: ['./new-vacation-request.component.scss'],
  imports: [IonDatetime, IonBadge, CommonModule, FormsModule],
})
export class NewVacationRequestComponent {
  employee = input.required<Employee>();

  constructor(
    private employeeService: Employees,
    private vacationService: Vacations,
  ) {
    addIcons({ calendarNumberSharp, archiveOutline });
  }

  selectedDates = signal<string[]>([]);

  daysRequested = computed(() => this.selectedDates().length);

  isOverLimit = computed(() => {
    const limit = this.employee()?.vacationRemaning || 0;
    return this.daysRequested() > limit;
  });

  handleDateChange(event: any) {
    const value = event.detail.value;
    // If the calendar allows multiple selection, value will be an array. If it's single selection, it will be a string.
    //this logic ensures that we always store an array of dates, even if only one date is selected.
    this.selectedDates.set(Array.isArray(value) ? value : [value]);
  }

  saveVacation() {
    const newRequest: VacationRequest = {
      id: Date.now(),
      employeeId: this.employee().id,
      startDate: this.selectedDates().sort()[0],
      endDate: this.selectedDates().sort().reverse()[0],
      totalDays: this.daysRequested(),
      status: 'pending',
      type: 'vacation',
      createdAt: new Date().toISOString(),
    };

    this.vacationService.addRequest(newRequest);
    const employee: Employee | undefined = this.employee();
    if (employee != undefined) {
      const updatedEmployee = {
        ...employee,
        vacationRemaning: employee.vacationRemaning - this.daysRequested(),
      };
      this.UpdateEmployee(updatedEmployee);
    }
  }

  UpdateEmployee(employee: Employee) {
    this.employeeService.updateEmployee(employee);
  }
}
