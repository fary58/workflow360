"use client";

import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import UserProfile from "@/components/dashboard/UserProfile";
import EmployeeList from "@/components/dashboard/EmployeeList";
import StatCard from "@/components/dashboard/StatCard";
import StatsOverview from "@/components/dashboard/StatsOverview";
import AddEmployee from "@/components/dashboard/AddEmployee";
import AttendanceList from "@/components/dashboard/AttendanceList";
import type { User, Employee, StatCard as StatCardType } from "@/types/user";
import { initialAttendance } from "@/data/attendance";
import AttendanceSummary from "@/components/dashboard/AttendanceSummary";
import ShiftList from "@/components/dashboard/ShiftList";

const newUser: User = {
  id: 1,
  name: "Farrukh",
  email: "farrukh@gmail.com",
  role: "Manager",
};

const initialEmployees: Employee[] = [
  { id: 1, name: "Farrukh", role: "Manager", email: "farrukh@gmail.com" },
  { id: 2, name: "Ahmed", role: "Employee", email: "Ahmed@gmail.com" },
  { id: 3, name: "John", role: "Admin", email: "john@gmail.com" },
  { id: 4, name: "Ali", role: "Employee", email: "ali@gmail.com" },
  { id: 5, name: "David", role: "Employee", email: "david@gmail.com" },
  { id: 6, name: "Mark", role: "Employee", email: "david@gmail.com" },
  { id: 7, name: "Samuel", role: "Employee", email: "david@gmail.com" },
  { id: 8, name: "Eden", role: "Admin", email: "david@gmail.com" },
];

const cards: StatCardType[] = [
  {
    title: "Total Employees",
    value: 125,
    description: "Currently registered employees",
  },
  {
    title: "Active Employees",
    value: 110,
    description: "Employees currently active",
  },
  {
    title: "On Leave",
    value: 8,
    description: "Employees on leave",
  },
  {
    title: "On Shift",
    value: 24,
    description: "Employees on shift",
  },
];

const card: StatCardType = {
  title: "Single Card",
  value: 1,
  description: "Here is the description",
};

export default function DashboardPage() {
  const [employeeList, setEmployeeList] =
    useState<Employee[]>(initialEmployees);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleAddEmployee = (employeeData: Omit<Employee, "id">) => {
    setEmployeeList((prev) => {
      const newId =
        prev.length > 0 ? Math.max(...prev.map((emp) => emp.id)) + 1 : 1;

      const newEmployee: Employee = {
        id: newId,
        ...employeeData,
      };

      return [...prev, newEmployee];
    });
  };

  const handleEditEmployee = (updated: Employee) => {
    setEmployeeList((prev) =>
      prev.map((employee) => (employee.id === updated.id ? updated : employee)),
    );
  };

  const handleDeleteEmployee = (id: number) => {
    setEmployeeList((prev) => prev.filter((employee) => employee.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-2 text-slate-500">
              Welcome to WorkFlow360. Here's your overview.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Add Employee
          </button>
        </div>

        <UserProfile user={newUser} />
        <StatCard card={card} />
        <EmployeeList
          employees={employeeList}
          onUpdate={handleEditEmployee}
          onDelete={handleDeleteEmployee}
        />
        <StatsOverview cards={cards} />
        <AttendanceSummary card={initialAttendance} />

        {isAddOpen && (
          <AddEmployee
            onClose={() => setIsAddOpen(false)}
            onAdd={handleAddEmployee}
          />
        )}
        {/* <AttendanceList /> */}
        <ShiftList />
      </main>
    </div>
  );
}
