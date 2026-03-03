import { Injectable, signal, Signal, computed } from '@angular/core';
import { VacationRequest } from '../interfaces/vacationRequest.mode';

@Injectable({
  providedIn: 'root',
})
export class Vacations {
  private _requests = signal<VacationRequest[]>([
    {
      id: 101,
      employeeId: 1,
      startDate: '2026-03-10',
      endDate: '2026-03-15',
      totalDays: 5,
      status: 'approved',
      type: 'vacation',
      createdAt: '2026-01-01T10:00:00Z',
    },
    {
      id: 102,
      employeeId: 1,
      startDate: '2026-06-01',
      endDate: '2026-06-10',
      totalDays: 9,
      status: 'pending',
      type: 'vacation',
      createdAt: '2026-02-20T14:30:00Z',
    },
    {
      id: 103,
      employeeId: 2,
      startDate: '2026-04-15',
      endDate: '2026-04-20',
      totalDays: 5,
      status: 'approved',
      type: 'vacation',
      createdAt: '2026-02-10T09:15:00Z',
    },
    {
      id: 104,
      employeeId: 2,
      startDate: '2026-07-05',
      endDate: '2026-07-12',
      totalDays: 7,
      status: 'rejected',
      type: 'vacation',
      createdAt: '2026-02-25T11:45:00Z',
    },
    {
      id: 105,
      employeeId: 3,
      startDate: '2026-05-01',
      endDate: '2026-05-08',
      totalDays: 7,
      status: 'pending',
      type: 'vacation',
      createdAt: '2026-02-18T14:00:00Z',
    },
    {
      id: 106,
      employeeId: 4,
      startDate: '2026-03-20',
      endDate: '2026-03-25',
      totalDays: 5,
      status: 'approved',
      type: 'vacation',
      createdAt: '2026-01-15T08:30:00Z',
    },
    {
      id: 107,
      employeeId: 5,
      startDate: '2026-08-10',
      endDate: '2026-08-20',
      totalDays: 10,
      status: 'pending',
      type: 'vacation',
      createdAt: '2026-02-28T16:20:00Z',
    },
    {
      id: 108,
      employeeId: 101,
      startDate: '2026-04-01',
      endDate: '2026-04-10',
      totalDays: 9,
      status: 'approved',
      type: 'vacation',
      createdAt: '2026-02-05T10:00:00Z',
    },
    {
      id: 109,
      employeeId: 102,
      startDate: '2026-05-15',
      endDate: '2026-05-18',
      totalDays: 3,
      status: 'pending',
      type: 'vacation',
      createdAt: '2026-02-22T13:10:00Z',
    },
    {
      id: 110,
      employeeId: 103,
      startDate: '2026-06-15',
      endDate: '2026-06-22',
      totalDays: 7,
      status: 'approved',
      type: 'vacation',
      createdAt: '2026-02-12T09:45:00Z',
    },
  ]);

  public requests = this._requests.asReadonly();

  addRequest(request: VacationRequest) {
    this._requests.update((all) => [request, ...all]);
    console.log('New vacation request added:', request);
  }

  getRequestsByEmployee(empId: Signal<number>) {
    return computed(() =>
      this.requests().filter((r) => r.employeeId === empId()),
    );
  }
}
