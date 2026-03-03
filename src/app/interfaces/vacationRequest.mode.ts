export interface VacationRequest {
  id: string | number;
  employeeId: number;
  startDate: string;
  endDate: string;
  totalDays: number;
  status: 'pending' | 'approved' | 'rejected';
  type: 'vacation' | 'sick' | 'personal';
  createdAt: string;
}
