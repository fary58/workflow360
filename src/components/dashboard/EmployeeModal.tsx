"use client";

import type { Employee } from "@/types/user";

interface EmployeeModalProps {
  employee: Employee;
  onClose: () => void;
}

export default function EmployeeModal({ employee, onClose }: EmployeeModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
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

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}