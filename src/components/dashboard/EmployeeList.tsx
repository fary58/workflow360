"use client";

import { useState } from "react";
import type { Employee } from "@/types/user";
import EmployeeModal from "./EmployeeModal";

interface EmployeeListProps {
  employees: Employee[];
  onUpdate: (updated: Employee) => void;
  onDelete: (id: number) => void;
}

function EmployeeList({ employees, onUpdate, onDelete }: EmployeeListProps) {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [role, setRole] = useState<"all" | "admin" | "manager" | "employee">(
    "all",
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );

  // Search
  const filteredEmployees = employees.filter((employee) => {
    const query = search.toLowerCase();

    return (
      employee.name.toLowerCase().includes(query) ||
      employee.email.toLowerCase().includes(query)
    );
  });

  // Filter by role
  const roleFilteredEmployees = filteredEmployees.filter((employee) => {
     if (role === "all") return true;
    return employee.role.toLowerCase() === role;
  });

  // Sort
  const sortedEmployees = [...roleFilteredEmployees].sort((a, b) => {
    const comparison = a.name.localeCompare(b.name);

    return sortOrder === "asc" ? comparison : -comparison;
  });

  // Pagination
  const employeesPerPage = 5;
  const totalPages = Math.ceil(sortedEmployees.length / employeesPerPage);

  const lastIndex = currentPage * employeesPerPage;
  const firstIndex = lastIndex - employeesPerPage;

  const currentEmployees = sortedEmployees.slice(firstIndex, lastIndex);

  const handleEditEmployee = (updated: Employee) => {
    onUpdate(updated);
  };

  const handleDeleteEmployee = (id: number) => {
    onDelete(id);
  };

  return (
    <div className="w-full space-y-4">
      {/* Search */}
      <div>
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search employees by name or email..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Filters */}
      <div className="flex justify-between items-center gap-3">
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="asc">Name: A–Z</option>
          <option value="desc">Name: Z–A</option>
        </select>

        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value as "all" | "admin" | "manager" | "employee");
            setCurrentPage(1);
          }}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="employee">Employee</option>
        </select>
      </div>

      {/* Employee Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        {currentEmployees.length > 0 ? (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">Employee</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">ID</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {currentEmployees.map((employee) => (
                <tr
                  key={employee.id}
                  onClick={() => setSelectedEmployee(employee)}
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {employee.name}
                  </td>

                  <td className="px-4 py-4 text-gray-600">{employee.email}</td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        employee.role === "Admin"
                          ? "bg-purple-100 text-purple-700"
                          : employee.role === "Manager"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {employee.role}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-gray-500">#{employee.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-12 text-center">
            <p className="text-sm text-gray-500">No employees found.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Page {currentPage} of {totalPages || 1}
        </p>

        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
      {selectedEmployee && (
        <EmployeeModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onUpdate={handleEditEmployee}
          onDelete={handleDeleteEmployee}
        />
      )}
    </div>
  );
}

export default EmployeeList;
