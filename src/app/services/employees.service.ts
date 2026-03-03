import { computed, Injectable, Signal, WritableSignal } from '@angular/core';
import { Employee } from '../interfaces/employee.model';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employees {
  private employees: Employee[] = [
    {
      id: 1,
      name: 'Alice Johnson',
      position: 'Head of HR',
      department: 'Human Resources',
      email: 'alice@company.com',
      avatar: 'https://i.pravatar.cc/150?u=1',
      vacationRemaning: 15,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 2,
      name: 'Bob Smith',
      position: 'Software Engineer',
      department: 'IT',
      email: 'bob@company.com',
      avatar: 'https://i.pravatar.cc/150?u=2',
      vacationRemaning: 10,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 3,
      name: 'Charlie Davis',
      position: 'Product Manager',
      department: 'Management',
      email: 'charlie@company.com',
      avatar: 'https://i.pravatar.cc/150?u=3',
      vacationRemaning: 12,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 4,
      name: 'Diana Prince',
      position: 'QA Engineer',
      department: 'IT',
      email: 'diana@company.com',
      avatar: 'https://i.pravatar.cc/150?u=4',
      vacationRemaning: 18,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 5,
      name: 'Edward Norton',
      position: 'HR Specialist',
      department: 'Human Resources',
      email: 'edward@company.com',
      avatar: 'https://i.pravatar.cc/150?u=5',
      vacationRemaning: 20,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 101,
      name: 'Sarah Jenkins',
      position: 'Senior Software Engineer',
      department: 'Engineering',
      email: 'sarah.jenkins@company.com',
      avatar: 'https://i.pravatar.cc/150?u=101',
      vacationRemaning: 12,
      dateofAdmission: new Date('2021-03-15T09:00:00Z'),
      address: '123 Tech Lane, San Francisco, CA',
      totalVacationPerYear: 25,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 102,
      name: 'Marcus Chen',
      position: 'Product Designer',
      department: 'Design',
      email: 'm.chen@company.com',
      avatar: 'https://i.pravatar.cc/150?u=102',
      vacationRemaning: 5,
      dateofAdmission: new Date('2022-11-01T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 20,
      dateOfBirth: new Date('1990-05-22T00:00:00Z'),
    },
    {
      id: 103,
      name: 'Elena Rodriguez',
      position: 'HR Manager',
      department: 'People & Culture',
      email: 'elena.rodriguez@company.com',
      avatar: 'https://i.pravatar.cc/150?u=103',
      vacationRemaning: 18,
      dateofAdmission: new Date('2019-06-10T09:00:00Z'),
      totalVacationPerYear: 30,
      dateOfBirth: new Date('1985-12-12T00:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
    },
    {
      id: 104,
      name: 'James Wilson',
      position: 'Data Analyst',
      department: 'Business Intelligence',
      email: 'j.wilson@company.com',
      avatar: 'https://i.pravatar.cc/150?u=104',
      vacationRemaning: 2,
      dateOfBirth: new Date('1992-08-30T00:00:00Z'),
      dateofAdmission: new Date('2023-01-20T09:00:00Z'),
      address: '456 Creative Blvd, Austin, TX',
      totalVacationPerYear: 22,
    },
  ];

  private _employeeData = signal<Employee[]>(this.employees);

  private _searchName = signal<string>('');

  public filteredByName = computed(() => {
    const name = this._searchName().toLowerCase();
    return this._employeeData().filter((emp) =>
      emp.name.toLowerCase().includes(name),
    );
  });

  setSearchName(name: string) {
    this._searchName.set(name);
  }

  addEmployee(newEmployee: Employee) {
    this.setSearchName('');
    this._employeeData.update((currentList) => [...currentList, newEmployee]);
  }

  updateEmployee(updatedEmployee: Employee) {
    this._employeeData.update((currentList) =>
      currentList.map((emp) =>
        emp.id === updatedEmployee.id ? { ...emp, ...updatedEmployee } : emp,
      ),
    );
  }
}
