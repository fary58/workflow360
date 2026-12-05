export type UserRole = "Admin" | "Manager" | "Employee";
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface Employee {
  name: string;
  id: number;
  email: string;
  role: UserRole;
}

export interface StatCard {
  title: string;
  value: number;
  description: string;
}

export interface Attendance {
  id: number;
  employeeId: number;
  employeeName: string;
  date: string;
  status: "Present" | "Absent" | "Late";
  checkIn: string | null;
  checkOut: string | null;
}

export interface Shift {
  id: number;
  employeeId: number;
  employeeName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}
