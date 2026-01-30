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
      position: 'Lead Designer',
      department: 'Creative',
      email: 'alice@company.com',
      avatar: 'https://i.pravatar.cc/150?u=1',
      vacationRemaning: 15,
    },
    {
      id: 2,
      name: 'Bob Smith',
      position: 'Software Engineer',
      department: 'IT',
      email: 'bob@company.com',
      avatar: 'https://i.pravatar.cc/150?u=2',
      vacationRemaning: 10,
    },
    {
      id: 3,
      name: 'Charlie Davis',
      position: 'Product Manager',
      department: 'Management',
      email: 'charlie@company.com',
      avatar: 'https://i.pravatar.cc/150?u=3',
      vacationRemaning: 12,
    },
    {
      id: 4,
      name: 'Diana Prince',
      position: 'QA Engineer',
      department: 'IT',
      email: 'diana@company.com',
      avatar: 'https://i.pravatar.cc/150?u=4',
      vacationRemaning: 18,
    },
    {
      id: 5,
      name: 'Edward Norton',
      position: 'HR Specialist',
      department: 'Human Resources',
      email: 'edward@company.com',
      avatar: 'https://i.pravatar.cc/150?u=5',
      vacationRemaning: 20,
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
    this._employeeData.update((currentList) => [...currentList, newEmployee]);
  }
}
