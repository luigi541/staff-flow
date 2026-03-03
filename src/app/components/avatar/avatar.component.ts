import { Component, OnInit } from '@angular/core';
import { IonAvatar, IonLabel, IonItem } from '@ionic/angular/standalone';
import { Employee } from 'src/app/interfaces/employee.model';
import { Employees } from 'src/app/services/employees.service';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss'],
  imports: [IonItem, IonLabel, IonAvatar],
})
export class AvatarComponent implements OnInit {
  user!: Employee;

  constructor(private employees: Employees) {}

  ngOnInit() {
    // For demonstration, we'll just take the first employee as the logged-in user
    this.user = this.employees.filteredByName()[0];
  }
}
