"use client";

import type { Attendance } from "@/types/user";
import { initialAttendance } from "@/data/attendance";

export default function AttendanceList() {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">Employee</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Check-in</th>
            <th className="px-4 py-3 font-medium">Check-out</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {initialAttendance.map((attendance) => (
            <tr key={attendance.id} className="hover:bg-gray-50">
              <td className="px-4 py-4 font-medium text-gray-900">
                {attendance.employeeName}
              </td>

              <td className="px-4 py-4 text-gray-600">{attendance.date}</td>

              <td className="px-4 py-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    attendance.status === "Present"
                      ? "bg-green-100 text-green-700"
                      : attendance.status === "Late"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {attendance.status}
                </span>
              </td>

              <td className="px-4 py-4 text-gray-600">
                {attendance.checkIn ?? "—"}
              </td>

              <td className="px-4 py-4 text-gray-600">
                {attendance.checkOut ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
