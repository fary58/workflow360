"use client";

import React, { useState } from "react";
import type { Employee } from "@/types/user";

interface EmployeeModalProps {
  employee: Employee;
  onClose: () => void;
  onUpdate?: (updated: Employee) => void;
  onDelete?: (id: number) => void;
}

export default function EmployeeModal({
  employee,
  onClose,
  onUpdate,
  onDelete,
}: EmployeeModalProps) {
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(employee.name);
  const [email, setEmail] = useState(employee.email);
  const [role, setRole] = useState(employee.role);

  const handleStartEdit = () => {
    setName(employee.name);
    setEmail(employee.email);
    setRole(employee.role);
    setEdit(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    onUpdate?.({
      ...employee,
      name: name.trim(),
      email: email.trim(),
      role: role,
    });
    setEdit(false);
    onClose();
  };

  // const handleDelete = () =>{
  //   console.log("HERE");
  // }

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}?`,
    );

    if (!confirmed) return;

    onDelete?.(employee.id);
    onClose();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      {!edit ? (
        <div
          className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-xl"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="employee-modal-title"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2
                id="employee-modal-title"
                className="text-lg font-semibold text-gray-900"
              >
                {employee.name}
              </h2>
              <p className="text-sm text-gray-500">#{employee.id}</p>
            </div>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
              {employee.role}
            </span>
          </div>

          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <p>
              <span className="font-medium text-gray-900">Email:</span>{" "}
              {employee.email}
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Delete
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
              >
                Close
              </button>

              <button
                type="button"
                onClick={handleStartEdit}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-xl"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-employee-title"
        >
          <h2
            id="edit-employee-title"
            className="text-lg font-semibold text-gray-900"
          >
            Edit Employee
          </h2>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="employee-name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                id="employee-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="employee-email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                id="employee-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="employee-role"
                className="block text-sm font-medium text-gray-700"
              >
                Role
              </label>

              <select
                id="employee-role"
                value={role}
                onChange={(e) => setRole(e.target.value as Employee["role"])}
                className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Employee">Employee</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                onClick={() => setEdit(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
